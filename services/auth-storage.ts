import { KeycloakTokens } from './keycloak';

// Simple in-memory storage for development
class MemoryStorage {
    private storage: Map<string, string> = new Map();

    async getItem(key: string): Promise<string | null> {
        return this.storage.get(key) || null;
    }

    async setItem(key: string, value: string): Promise<void> {
        this.storage.set(key, value);
    }

    async removeItem(key: string): Promise<void> {
        this.storage.delete(key);
    }

    async clear(): Promise<void> {
        this.storage.clear();
    }
}

// Try to import AsyncStorage, fall back to memory storage
let AsyncStorage: any = null;
try {
    AsyncStorage = require('@react-native-async-storage/async-storage').default;
} catch (error) {
    console.log('🔄 AsyncStorage not available, using memory storage fallback');
    AsyncStorage = new MemoryStorage();
}

// Try to import SecureStore
let SecureStore: any = null;
try {
    SecureStore = require('expo-secure-store');
} catch (error) {
    console.log('🔄 ExpoSecureStore not available, will use AsyncStorage fallback');
}

const ACCESS_TOKEN_KEY = 'howto_access_token';
const REFRESH_TOKEN_KEY = 'howto_refresh_token';
const ID_TOKEN_KEY = 'howto_id_token';

export class AuthStorage {
    private static async storeItem(key: string, value: string): Promise<void> {
        if (SecureStore) {
            try {
                // Try SecureStore first (for production builds)
                await SecureStore.setItemAsync(key, value);
                return;
            } catch (error) {
                console.log('🔄 SecureStore not available, falling back to AsyncStorage');
            }
        }
        // Fallback to AsyncStorage (for development mode)
        await AsyncStorage.setItem(key, value);
    }

    private static async getItem(key: string): Promise<string | null> {
        if (SecureStore) {
            try {
                // Try SecureStore first
                return await SecureStore.getItemAsync(key);
            } catch (error) {
                console.log('🔄 SecureStore not available, falling back to AsyncStorage');
            }
        }
        // Fallback to AsyncStorage
        return await AsyncStorage.getItem(key);
    }

    private static async deleteItem(key: string): Promise<void> {
        if (SecureStore) {
            try {
                // Try SecureStore first
                await SecureStore.deleteItemAsync(key);
                return;
            } catch (error) {
                console.log('🔄 SecureStore not available, falling back to AsyncStorage');
            }
        }
        // Fallback to AsyncStorage
        await AsyncStorage.removeItem(key);
    }

    static async storeTokens(tokens: KeycloakTokens): Promise<void> {
        try {
            console.log('💾 AuthStorage: Starting token storage...');
            console.log('📋 AuthStorage: Storing tokens with userInfo:', {
                hasAccessToken: !!tokens.accessToken,
                accessTokenLength: tokens.accessToken.length,
                hasRefreshToken: !!tokens.refreshToken,
                hasIdToken: !!tokens.idToken,
                idTokenLength: tokens.idToken?.length || 0,
                hasUserInfo: !!tokens.userInfo,
                userName: tokens.userInfo?.name || 'N/A',
                userEmail: tokens.userInfo?.email || 'N/A'
            });

            await this.storeItem(ACCESS_TOKEN_KEY, tokens.accessToken);
            console.log('✅ AuthStorage: Access token stored');

            if (tokens.refreshToken) {
                await this.storeItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
                console.log('✅ AuthStorage: Refresh token stored');
            }

            if (tokens.idToken) {
                await this.storeItem(ID_TOKEN_KEY, tokens.idToken);
                console.log('✅ AuthStorage: ID token stored');
            }

            console.log('✅ AuthStorage: All tokens stored successfully');
        } catch (error) {
            console.error('❌ AuthStorage: Error storing tokens:', error);
        }
    }

    static async getAccessToken(): Promise<string | null> {
        try {
            const token = await this.getItem(ACCESS_TOKEN_KEY);
            console.log('🔑 AuthStorage: Retrieved access token:', {
                found: !!token,
                length: token?.length || 0,
                preview: token ? token.substring(0, 50) + '...' : 'N/A'
            });
            return token;
        } catch (error) {
            console.error('❌ AuthStorage: Error retrieving access token:', error);
            return null;
        }
    }

    static async getRefreshToken(): Promise<string | null> {
        try {
            return await this.getItem(REFRESH_TOKEN_KEY);
        } catch (error) {
            console.error('❌ Error retrieving refresh token:', error);
            return null;
        }
    }

    static async getIdToken(): Promise<string | null> {
        try {
            const token = await this.getItem(ID_TOKEN_KEY);
            console.log('🔑 AuthStorage: Retrieved ID token:', {
                found: !!token,
                length: token?.length || 0,
                preview: token ? token.substring(0, 50) + '...' : 'N/A'
            });
            return token;
        } catch (error) {
            console.error('❌ AuthStorage: Error retrieving ID token:', error);
            return null;
        }
    }

    static async isAuthenticated(): Promise<boolean> {
        try {
            const token = await this.getAccessToken();
            const isAuthenticated = !!token;
            console.log('🔐 Authentication check:', isAuthenticated ? 'authenticated' : 'not authenticated');
            return isAuthenticated;
        } catch (error) {
            console.error('❌ Error checking authentication status:', error);
            return false;
        }
    }

    static async clearTokens(): Promise<void> {
        try {
            await this.deleteItem(ACCESS_TOKEN_KEY);
            await this.deleteItem(REFRESH_TOKEN_KEY);
            await this.deleteItem(ID_TOKEN_KEY);
            console.log('✅ Tokens cleared successfully');
        } catch (error) {
            console.error('❌ Error clearing tokens:', error);
        }
    }
}