import * as WebBrowser from 'expo-web-browser';
import {CLIENT_ID, KC_REALM, KC_URL} from '@env';
import {AuthStorage} from './auth-storage';
import {JWTUtils} from './jwt-utils';
import * as AuthSession from 'expo-auth-session';
import {Platform} from "react-native";

WebBrowser.maybeCompleteAuthSession();

export interface KeycloakTokens {
    accessToken: string;
    refreshToken: string | null;
    idToken: string | null;
    tokenType: string;
    expiresIn: number;
    userInfo?: {
        name: string;
        email: string;
        preferred_username?: string;
        given_name?: string;
        family_name?: string;
    } | null;
}

export interface KeycloakConfig {
    url: string;
    realm: string;
    clientId: string;
    // redirectUri: string;
}

export class KeycloakService {
    private config: KeycloakConfig;
    private static instance: KeycloakService;

    private constructor(config: KeycloakConfig) {
        this.config = config;
    }

    static getInstance(config?: KeycloakConfig): KeycloakService {
        if (!KeycloakService.instance && config) {
            KeycloakService.instance = new KeycloakService(config);
        }
        return KeycloakService.instance;
    }

    async login(): Promise<KeycloakTokens | null> {
        try {
            // Fetch discovery document
            const discovery = await this.getDiscoveryDocument();
            // Create redirect URI - use the simple scheme format that Keycloak expects
            const redirectUri = AuthSession.makeRedirectUri({
                scheme: 'howto-app',
                path: '/',
            });
            // Create auth request without PKCE for simplicity and compatibility
            const authRequest = new AuthSession.AuthRequest({
                clientId: this.config.clientId,
                redirectUri,
                scopes: ['openid', 'profile', 'email'], // Todo what does this do
                usePKCE: true,
            });
            // Prompt for authentication
            const result = await authRequest.promptAsync(discovery, {
                showInRecents: true,
            });
            if (result.type === 'success' && result.params.code) {
                const code = result.params.code;
                const error = result.params.error;

                // 🔥 GET PKCE CODE VERIFIER
                const codeVerifier = authRequest.codeVerifier;

                if (error) {
                    console.error('Authentication error:', error);
                    return null;
                }

                if (code) {
                    return await this.exchangeCodeForTokens(
                        code,
                        redirectUri,
                        codeVerifier
                    );
                }
            } else {
                console.log('Authentication failed or cancelled');
                console.log('Result type:', result.type);
            }

            return null;
        } catch (error) {
            console.error('Keycloak login error:', error);
            console.error('Error details:', JSON.stringify(error, null, 2));
            return null;
        }
    }


    private async getDiscoveryDocument() {
        const discoveryUrl = `${this.config.url}/realms/${this.config.realm}/.well-known/openid-configuration`;
        const response = await fetch(discoveryUrl);

        if (!response.ok) {
            throw new Error(`Failed to fetch discovery document: ${response.status}`);
        }

        const discovery = await response.json();
        return {
            authorizationEndpoint: discovery.authorization_endpoint,
            tokenEndpoint: discovery.token_endpoint,
            revocationEndpoint: discovery.revocation_endpoint,
            endSessionEndpoint: discovery.end_session_endpoint,
        };
    }

    async isAuthenticated(): Promise<boolean> {
        return await AuthStorage.isAuthenticated();
    }

    private async exchangeCodeForTokens(
        code: string,
        redirectUri: string,
        codeVerifier?: string
    ): Promise<KeycloakTokens | null> {
        try {
            const discovery = await this.getDiscoveryDocument();
            const formData = new URLSearchParams({
                grant_type: 'authorization_code',
                code: code,
                redirect_uri: redirectUri,
                client_id: this.config.clientId,
            });

            if (codeVerifier) {
                formData.append('code_verifier', codeVerifier);
            }
            const response = await fetch(discovery.tokenEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error('Token exchange failed with status:', response.status);
                console.error('Error response body:', errorText);
                throw new Error(`Token exchange failed: ${response.status} - ${errorText}`);
            }

            const data = await response.json();

            // Log any additional fields that might be in the response
            const standardFields = ['access_token', 'refresh_token', 'id_token', 'scope', 'token_type', 'expires_in', 'session_state'];
            const additionalFields = Object.keys(data).filter(key => !standardFields.includes(key));
            if (additionalFields.length > 0) {
                additionalFields.forEach(field => {
                    console.log(`📋 ${field}:`, data[field]);
                });
            }

            // Extract user info from ID token
            let userInfo = null;
            if (data.id_token) {
                // ALSO TRY TO EXTRACT USER INFO FROM ACCESS TOKEN AS FALLBACK
                let accessTokenInfo = null;
                try {
                    accessTokenInfo = JWTUtils.extractUserInfo(data.access_token);
                } catch (error) {
                    console.log('Keycloak: Could not extract from access token:', error);
                }

                userInfo = JWTUtils.extractUserInfo(data.id_token);

                if (userInfo) {

                } else if (accessTokenInfo) {
                    userInfo = accessTokenInfo;
                } else {
                    console.log('Keycloak: User info extraction failed from both tokens');
                }
            } else {
                console.log('Keycloak: No ID token received from Keycloak');
                console.log('Keycloak: Available response fields:', Object.keys(data));

                // TRY TO GET USER INFO FROM ACCESS TOKEN IF NO ID TOKEN
                if (data.access_token) {
                    console.log('Keycloak: Attempting to extract user info from access token only...');
                    try {
                        userInfo = JWTUtils.extractUserInfo(data.access_token);
                        console.log('Keycloak: Extracted user info from access token:', userInfo);
                    } catch (error) {
                        console.log('Keycloak: Could not extract user info from access token:', error);
                    }
                }
            }

            const tokens = {
                accessToken: data.access_token,
                refreshToken: data.refresh_token || null,
                idToken: data.id_token || null,
                tokenType: data.token_type,
                expiresIn: data.expires_in,
                userInfo,
            };

            // Store tokens securely
            await AuthStorage.storeTokens(tokens);

            return tokens;
        } catch (error) {
            console.error('Token exchange error:', error);
            console.error('Error details:', JSON.stringify(error, null, 2));
            return null;
        }
    }

    async logout(refreshToken?: string | null, idToken?: string | null): Promise<void> {
        try {
            const discovery = await this.getDiscoveryDocument();
            const redirectUri = 'howto-app://login';

            // Clear stored tokens first
            await AuthStorage.clearTokens();

            if (discovery.endSessionEndpoint) {
                const logoutUrl = new URL(discovery.endSessionEndpoint);
                logoutUrl.searchParams.append('post_logout_redirect_uri', redirectUri);

                if (idToken) {
                    logoutUrl.searchParams.append('id_token_hint', idToken);
                }

                if (refreshToken) {
                    logoutUrl.searchParams.append('refresh_token', refreshToken);
                }

                await WebBrowser.openBrowserAsync(logoutUrl.toString());
            } else {
                console.log('No end session endpoint found, using token revocation');
                if (refreshToken && discovery.revocationEndpoint) {
                    await this.revokeToken(refreshToken, discovery.revocationEndpoint);
                }
            }
        } catch (error) {
            console.error('Logout error:', error);
        }
    }

    private async revokeToken(token: string, revocationEndpoint: string): Promise<void> {
        try {
            const formData = new URLSearchParams({
                token: token,
                client_id: this.config.clientId,
                token_type_hint: 'refresh_token',
            });

            const response = await fetch(revocationEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });

            if (!response.ok) {
                console.error('Token revocation failed:', response.status);
            }
        } catch (error) {
            console.error('Token revocation error:', error);
        }
    }

    async getStoredTokens(): Promise<KeycloakTokens | null> {
        const accessToken = await AuthStorage.getAccessToken();
        const refreshToken = await AuthStorage.getRefreshToken();
        const idToken = await AuthStorage.getIdToken();

        if (accessToken) {
            // Extract user info from stored ID token
            let userInfo = null;
            if (idToken) {
                userInfo = JWTUtils.extractUserInfo(idToken);
            } else {
                console.log('Keycloak: No ID token found in storage');
            }

            return {
                accessToken,
                refreshToken,
                idToken,
                tokenType: 'Bearer',
                expiresIn: 3600, // Default value, should be refreshed from server
                userInfo,
            };
        }

        console.log('Keycloak: No access token found in storage');
        return null;
    }

    async getCurrentUserName(): Promise<string> {
        try {
            const tokens = await this.getStoredTokens();

            if (tokens?.userInfo?.name) {
                return tokens.userInfo.name;
            }
            if (tokens?.idToken) {
                return JWTUtils.extractUserName(tokens.idToken);
            }
            console.log('Keycloak: No user info available, returning fallback');
            return 'User';
        } catch (error) {
            console.error('Keycloak: Error getting current user name:', error);
            return 'User';
        }
    }

    async getCurrentUserEmail(): Promise<string> {
        try {
            const tokens = await this.getStoredTokens();

            if (tokens?.userInfo?.email) {
                return tokens.userInfo.email;
            }
            if (tokens?.idToken) {
                const userInfo = JWTUtils.extractUserInfo(tokens.idToken);
                return userInfo?.email || '';
            }
            console.log('Keycloak: No user email available, returning empty');
            return '';
        } catch (error) {
            console.error('Keycloak: Error getting current user email:', error);
            return '';
        }
    }

}


// function getKeycloakUrl(baseUrl: string): string {
//     // If running on Android emulator, replace localhost with 10.0.2.2
//     if (Platform.OS === 'android' && baseUrl.includes('localhost')) {
//         // const url = baseUrl.replace('localhost', '10.0.2.2'); //todo comment for extern phone
//         console.log('Android emulator detected: converting keycloak localhost to 10.0.2.2');
//         // console.log('Keycloak URL:', url); //todo comment for extern phone
//         // return url; //todo comment for extern phone
//     }
//     return baseUrl;
// }

export async function testKeycloakConnection(): Promise<boolean> {
    try {
        const baseUrl = /*getKeycloakUrl(*/keycloakConfig.url/*)*/;
        const testUrl = `${baseUrl}/realms/${keycloakConfig.realm}/.well-known/openid-configuration`;

        const response = await fetch(testUrl);

        if (response.ok) {
            await response.json();
            return true;
        } else {
            console.error('Keycloak connection failed:', response.status);
            return false;
        }
    } catch (error) {
        console.error('Keycloak connection test error:', error);
        return false;
    }

}


// Get base URL from environment and apply platform conversion
const baseKeycloakUrl = `${KC_URL}`;
const keycloakUrl = /*getKeycloakUrl(*/baseKeycloakUrl/*)*/;

export const keycloakConfig: KeycloakConfig = {
    url: keycloakUrl, //mss auth erachter
    realm: `${KC_REALM}`,
    clientId: `${CLIENT_ID}`,
    // redirectUri: 'howto-app://register'
};


export const keycloakService = KeycloakService.getInstance(keycloakConfig);