import * as WebBrowser from 'expo-web-browser';
import { KC_URL, KC_REALM, CLIENT_ID } from '@env';
import { AuthStorage } from './auth-storage';
import { JWTUtils } from './jwt-utils';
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
        console.log('🔑 Keycloak login started');

        try {
            // Fetch discovery document
            const discovery = await this.getDiscoveryDocument();
            console.log('🔍 Discovery document fetched successfully');

            // Create redirect URI - use the simple scheme format that Keycloak expects
            const redirectUri = AuthSession.makeRedirectUri({
                scheme: 'howto-app',
                path: '/',
            });

            console.log('🔗 Generated redirect URI:', redirectUri);

            // Create auth request without PKCE for simplicity and compatibility
            const authRequest = new AuthSession.AuthRequest({
                clientId: this.config.clientId,
                redirectUri,
                scopes: ['openid', 'profile', 'email'], // Todo what does this do
                usePKCE: true,
            });

            console.log('📱 Starting authentication session...');

            // Prompt for authentication
            const result = await authRequest.promptAsync(discovery, {
                showInRecents: true,
            });

            console.log('📄 Authentication result:', result);

            if (result.type === 'success'  && result.params.code) {
                console.log('✅ Authentication successful');
                const code = result.params.code;
                const error = result.params.error;

                // 🔥 GET PKCE CODE VERIFIER
                const codeVerifier = authRequest.codeVerifier;

                if (error) {
                    console.error('❌ Authentication error:', error);
                    return null;
                }

                if (code) {
                    console.log('🎫 Authorization code received');
                    const tokens = await this.exchangeCodeForTokens(
                        code,
                        redirectUri,
                        codeVerifier
                    );

                    return tokens;
                }
            } else {
                console.log('❌ Authentication failed or cancelled');
                console.log('📄 Result type:', result.type);
            }

            return null;
        } catch (error) {
            console.error('❌ Keycloak login error:', error);
            console.error('📋 Error details:', JSON.stringify(error, null, 2));
            return null;
        }
    }


    private async getDiscoveryDocument() {
        const discoveryUrl = `${this.config.url}/realms/${this.config.realm}/.well-known/openid-configuration`;

        console.log('🔍 Fetching discovery document from:', discoveryUrl);

        const response = await fetch(discoveryUrl);

        if (!response.ok) {
            throw new Error(`Failed to fetch discovery document: ${response.status}`);
        }

        const discovery = await response.json();
        console.log('✅ Discovery document fetched');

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
        console.log('🔄 Starting token exchange process');

        try {
            const discovery = await this.getDiscoveryDocument();
            console.log('🔗 Token endpoint:', discovery.tokenEndpoint);

            const formData = new URLSearchParams({
                grant_type: 'authorization_code',
                code: code,
                redirect_uri: redirectUri,
                client_id: this.config.clientId,
            });

            if (codeVerifier) {
                formData.append('code_verifier', codeVerifier);
            }

            console.log('📋 Form data for token exchange:', formData.toString());

            const response = await fetch(discovery.tokenEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });

            console.log('📡 Token exchange response status:', response.status);

            if (!response.ok) {
                const errorText = await response.text();
                console.error('❌ Token exchange failed with status:', response.status);
                console.error('📄 Error response body:', errorText);
                throw new Error(`Token exchange failed: ${response.status} - ${errorText}`);
            }

            const data = await response.json();
            console.log('✅ Token exchange successful');
            console.log('🎫 Access token type:', data.token_type);
            console.log('⏱️ Expires in:', data.expires_in);

            // LOG COMPLETE TOKEN RESPONSE FOR DEBUGGING
            console.log('🔍 KEYCLOAK TOKEN RESPONSE (COMPLETE):');
            console.log('=====================================');
            console.log('all data: ', data);
            console.log('📋 Response keys:', Object.keys(data));
            console.log('📋 Access token:', data.access_token ? 'PRESENT' : 'MISSING');
            console.log('📋 Access token length:', data.access_token?.length || 0);
            console.log('📋 Access token preview:', data.access_token ? data.access_token : 'N/A');
            console.log('📋 Refresh token:', data.refresh_token ? 'PRESENT' : 'MISSING');
            console.log('📋 Refresh token length:', data.refresh_token?.length || 0);
            console.log('📋 Refresh token preview:', data.refresh_token ? data.refresh_token.substring(0, 50) + '...' : 'N/A');
            console.log('📋 ID token:', data.id_token ? 'PRESENT' : 'MISSING');
            console.log('📋 ID token length:', data.id_token?.length || 0);
            console.log('📋 ID token preview:', data.id_token ? data.id_token.substring(0, 100) + '...' : 'N/A');
            console.log('📋 Scope:', data.scope || 'NOT PROVIDED');
            console.log('📋 Token type:', data.token_type);
            console.log('📋 Expires in:', data.expires_in);
            console.log('📋 Session state:', data.session_state || 'NOT PROVIDED');

            // Log any additional fields that might be in the response
            const standardFields = ['access_token', 'refresh_token', 'id_token', 'scope', 'token_type', 'expires_in', 'session_state'];
            const additionalFields = Object.keys(data).filter(key => !standardFields.includes(key));
            if (additionalFields.length > 0) {
                console.log('📋 Additional fields:', additionalFields);
                additionalFields.forEach(field => {
                    console.log(`📋 ${field}:`, data[field]);
                });
            }

            console.log('=====================================');

            // Extract user info from ID token
            let userInfo = null;
            if (data.id_token) {
                console.log('🔑 Keycloak: Starting ID token processing...');
                console.log('📋 Keycloak: ID token length:', data.id_token.length);
                console.log('📋 Keycloak: ID token preview:', data.id_token.substring(0, 50) + '...');

                // ALSO TRY TO EXTRACT USER INFO FROM ACCESS TOKEN AS FALLBACK
                console.log('🔄 Keycloak: Also checking access token for user info...');
                let accessTokenInfo = null;
                try {
                    accessTokenInfo = JWTUtils.extractUserInfo(data.access_token);
                    console.log('📋 Keycloak: Access token user info:', accessTokenInfo);
                } catch (error) {
                    console.log('⚠️ Keycloak: Could not extract from access token:', error);
                }

                userInfo = JWTUtils.extractUserInfo(data.id_token);
                console.log('👤 Keycloak: Extracted user info from ID token:', userInfo);

                if (userInfo) {
                    console.log('✅ Keycloak: User info extraction successful from ID token');
                    console.log('📋 Keycloak: User name:', userInfo.name);
                    console.log('📋 Keycloak: User email:', userInfo.email);
                } else if (accessTokenInfo) {
                    console.log('✅ Keycloak: User info extraction successful from access token');
                    userInfo = accessTokenInfo;
                    console.log('📋 Keycloak: User name (from access token):', userInfo.name);
                    console.log('📋 Keycloak: User email (from access token):', userInfo.email);
                } else {
                    console.log('⚠️ Keycloak: User info extraction failed from both tokens');
                }
            } else {
                console.log('⚠️ Keycloak: No ID token received from Keycloak');
                console.log('📋 Keycloak: Available response fields:', Object.keys(data));

                // TRY TO GET USER INFO FROM ACCESS TOKEN IF NO ID TOKEN
                if (data.access_token) {
                    console.log('🔄 Keycloak: Attempting to extract user info from access token only...');
                    try {
                        userInfo = JWTUtils.extractUserInfo(data.access_token);
                        console.log('👤 Keycloak: Extracted user info from access token:', userInfo);
                    } catch (error) {
                        console.log('❌ Keycloak: Could not extract user info from access token:', error);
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
            console.log('💾 Keycloak: Storing tokens...');
            await AuthStorage.storeTokens(tokens);
            console.log('✅ Keycloak: Tokens stored successfully');

            console.log('🎯 Keycloak: Login process completed');
            console.log('📋 Keycloak: Final token structure:', {
                hasAccessToken: !!tokens.accessToken,
                hasRefreshToken: !!tokens.refreshToken,
                hasIdToken: !!tokens.idToken,
                hasUserInfo: !!tokens.userInfo,
                userName: tokens.userInfo?.name || 'N/A'
            });

            return tokens;
        } catch (error) {
            console.error('❌ Token exchange error:', error);
            console.error('📋 Error details:', JSON.stringify(error, null, 2));
            return null;
        }
    }

    async logout(refreshToken?: string | null, idToken?: string | null): Promise<void> {
        try {
            const discovery = await this.getDiscoveryDocument();
            const redirectUri = 'howto-app://login';

            console.log('🚪 Starting logout process...');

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

                console.log('🔗 Logout URL:', logoutUrl.toString());
                await WebBrowser.openBrowserAsync(logoutUrl.toString());
            } else {
                console.log('🔗 No end session endpoint found, using token revocation');
                if (refreshToken && discovery.revocationEndpoint) {
                    await this.revokeToken(refreshToken, discovery.revocationEndpoint);
                }
            }
        } catch (error) {
            console.error('❌ Logout error:', error);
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
                console.error('❌ Token revocation failed:', response.status);
            } else {
                console.log('✅ Token revoked successfully');
            }
        } catch (error) {
            console.error('❌ Token revocation error:', error);
        }
    }

    async getStoredTokens(): Promise<KeycloakTokens | null> {
        console.log('🔑 Keycloak: getStoredTokens called...');

        const accessToken = await AuthStorage.getAccessToken();
        const refreshToken = await AuthStorage.getRefreshToken();
        const idToken = await AuthStorage.getIdToken();

        console.log('📋 Keycloak: Retrieved from storage:', {
            hasAccessToken: !!accessToken,
            accessTokenLength: accessToken?.length || 0,
            hasRefreshToken: !!refreshToken,
            hasIdToken: !!idToken,
            idTokenLength: idToken?.length || 0
        });

        if (accessToken) {
            // Extract user info from stored ID token
            let userInfo = null;
            if (idToken) {
                console.log('🔄 Keycloak: Extracting user info from stored ID token...');
                userInfo = JWTUtils.extractUserInfo(idToken);
                console.log('👤 Keycloak: Extracted userInfo from storage:', userInfo);
            } else {
                console.log('⚠️ Keycloak: No ID token found in storage');
            }

            const tokens = {
                accessToken,
                refreshToken,
                idToken,
                tokenType: 'Bearer',
                expiresIn: 3600, // Default value, should be refreshed from server
                userInfo,
            };

            console.log('✅ Keycloak: Returning stored tokens with userInfo:', {
                hasUserInfo: !!tokens.userInfo,
                userName: tokens.userInfo?.name || 'N/A'
            });

            return tokens;
        }

        console.log('⚠️ Keycloak: No access token found in storage');
        return null;
    }

    async getCurrentUserName(): Promise<string> {
        try {
            console.log('🔑 Keycloak: Getting current user name...');
            const tokens = await this.getStoredTokens();
            console.log('📋 Keycloak: Retrieved tokens for user name:', {
                hasTokens: !!tokens,
                hasUserInfo: !!tokens?.userInfo,
                hasIdToken: !!tokens?.idToken
            });

            if (tokens?.userInfo?.name) {
                console.log('✅ Keycloak: Using cached user name:', tokens.userInfo.name);
                return tokens.userInfo.name;
            }
            if (tokens?.idToken) {
                console.log('🔄 Keycloak: Extracting user name from ID token...');
                const userName = JWTUtils.extractUserName(tokens.idToken);
                console.log('✅ Keycloak: Extracted user name from token:', userName);
                return userName;
            }
            console.log('⚠️ Keycloak: No user info available, returning fallback');
            return 'User';
        } catch (error) {
            console.error('❌ Keycloak: Error getting current user name:', error);
            return 'User';
        }
    }
    async getCurrentUserEmail(): Promise<string> {
        try {
            console.log('🔑 Keycloak: Getting current user email...');
            const tokens = await this.getStoredTokens();
            console.log('📋 Keycloak: Retrieved tokens for user email:', {
                hasTokens: !!tokens,
                hasUserInfo: !!tokens?.userInfo,
                hasIdToken: !!tokens?.idToken
            });

            if (tokens?.userInfo?.email) {
                console.log('✅ Keycloak: Using cached user email:', tokens.userInfo.email);
                return tokens.userInfo.email;
            }
            if (tokens?.idToken) {
                console.log('🔄 Keycloak: Extracting user email from ID token...');
                const userInfo = JWTUtils.extractUserInfo(tokens.idToken);
                const email = userInfo?.email || '';
                console.log('✅ Keycloak: Extracted user email from token:', email);
                return email;
            }
            console.log('⚠️ Keycloak: No user email available, returning empty');
            return '';
        } catch (error) {
            console.error('❌ Keycloak: Error getting current user email:', error);
            return '';
        }
    }

}


function getKeycloakUrl(baseUrl: string): string {
    // If running on Android emulator, replace localhost with 10.0.2.2
    if (Platform.OS === 'android' && baseUrl.includes('localhost')) {
        const url = baseUrl.replace('localhost', '10.0.2.2');
        console.log('🔄 Android emulator detected: converting localhost to 10.0.2.2');
        console.log('📍 Original URL:', baseUrl);
        console.log('📍 Converted URL:', url);
        return url;
    }
    return baseUrl;
}

export async function testKeycloakConnection(): Promise<boolean> {
    try {
        console.log('🔍 Testing Keycloak connection...');
        console.log('📱 Platform:', Platform.OS);

        const baseUrl = getKeycloakUrl(keycloakConfig.url);
        const testUrl = `${baseUrl}/realms/${keycloakConfig.realm}/.well-known/openid-configuration`;

        const response = await fetch(testUrl);
        console.log('📡 Keycloak connection test status:', response.status);

        if (response.ok) {
            const config = await response.json();
            console.log('✅ Keycloak is accessible');
            console.log('🔑 Auth endpoint:', config.authorization_endpoint);
            console.log('🎫 Token endpoint:', config.token_endpoint);
            return true;
        } else {
            console.error('❌ Keycloak connection failed:', response.status);
            return false;
        }
    } catch (error) {
        console.error('❌ Keycloak connection test error:', error);
        return false;
    }

}


// Get base URL from environment and apply platform conversion
const baseKeycloakUrl = `${KC_URL}`;
const keycloakUrl = getKeycloakUrl(baseKeycloakUrl);

export const keycloakConfig: KeycloakConfig = {
    url: keycloakUrl, //mss auth erachter
    realm: `${KC_REALM}`,
    clientId: `${CLIENT_ID}`,
    // redirectUri: 'howto-app://register'
};


export const keycloakService = KeycloakService.getInstance(keycloakConfig);