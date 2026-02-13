export interface UserInfo {
    name: string;
    email: string;
    preferred_username?: string;
    given_name?: string;
    family_name?: string;
    sub?: string;
}

export class JWTUtils {
    /**
     * Decode JWT token without verification (for client-side use only)
     */
    static decodeToken(token: string): any {
        try {
            console.log('🔍 JWT Utils: Starting token decode...');
            console.log('📋 JWT Utils: Token length:', token.length);
            console.log('📋 JWT Utils: Token prefix:', token.substring(0, 20) + '...');

            const parts = token.split('.');
            console.log('📋 JWT Utils: Token parts count:', parts.length);

            if (parts.length !== 3) {
                console.error('❌ JWT Utils: Invalid token format - expected 3 parts, got', parts.length);
                return null;
            }

            const [header, payload, signature] = parts;
            console.log('📋 JWT Utils: Header length:', header.length);
            console.log('📋 JWT Utils: Payload length:', payload.length);
            console.log('📋 JWT Utils: Signature length:', signature.length);

            const base64Url = payload;
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');

            console.log('📋 JWT Utils: Base64 converted length:', base64.length);

            const jsonPayload = decodeURIComponent(
                atob(base64)
                    .split('')
                    .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                    .join('')
            );

            console.log('📋 JWT Utils: JSON payload length:', jsonPayload.length);
            console.log('📋 JWT Utils: Raw payload preview:', jsonPayload.substring(0, 200) + '...');

            const decoded = JSON.parse(jsonPayload);
            console.log('✅ JWT Utils: Token decoded successfully');
            console.log('📋 JWT Utils: Available claims:', Object.keys(decoded));

            // Log specific user-related claims
            const userClaims = ['name', 'given_name', 'family_name', 'email', 'preferred_username', 'sub'];
            userClaims.forEach(claim => {
                if (decoded[claim]) {
                    console.log(`👤 JWT Utils: ${claim} =`, decoded[claim]);
                }
            });

            return decoded;
        } catch (error) {
            console.error('❌ JWT Utils: Error decoding JWT token:', error);
            return null;
        }
    }

    /**
     * Extract user information from JWT token
     */
    static extractUserInfo(token: string): UserInfo | null {
        try {
            console.log('🔍 JWT Utils: Starting user info extraction...');
            console.log('📋 JWT Utils: Token length for extraction:', token.length);

            const decoded = this.decodeToken(token);
            if (!decoded) {
                console.error('❌ JWT Utils: Token decode failed, cannot extract user info');
                return null;
            }

            console.log('✅ JWT Utils: Token decoded, extracting user info...');

            // Log all available fields for debugging
            console.log('📋 JWT Utils: All available fields:', Object.keys(decoded));

            // Log name-related fields specifically
            const nameFields = ['name', 'given_name', 'family_name', 'preferred_username', 'email'];
            nameFields.forEach(field => {
                if (decoded[field]) {
                    console.log(`📋 JWT Utils: Found ${field} = "${decoded[field]}"`);
                } else {
                    console.log(`📋 JWT Utils: No ${field} found`);
                }
            });

            const userInfo = {
                name: decoded.name || decoded.preferred_username || decoded.email || 'User',
                email: decoded.email || '',
                preferred_username: decoded.preferred_username,
                given_name: decoded.given_name,
                family_name: decoded.family_name,
                sub: decoded.sub,
            };

            console.log('✅ JWT Utils: User info extracted:', userInfo);
            console.log('📋 JWT Utils: Final name choice:', userInfo.name);

            return userInfo;
        } catch (error) {
            console.error('❌ JWT Utils: Error extracting user info from token:', error);
            return null;
        }
    }

    /**
     * Extract user name from JWT token with fallbacks
     */
    static extractUserName(token: string): string {
        try {
            console.log('🔍 JWT Utils: Starting user name extraction...');

            const userInfo = this.extractUserInfo(token);
            if (!userInfo) {
                console.log('⚠️ JWT Utils: No user info extracted, returning fallback name');
                return 'User';
            }

            console.log('📋 JWT Utils: Available name fields:', {
                name: userInfo.name,
                given_name: userInfo.given_name,
                family_name: userInfo.family_name,
                preferred_username: userInfo.preferred_username,
                email: userInfo.email
            });

            // Try different name fields in order of preference
            let finalName = 'User';

            if (userInfo.name) {
                finalName = userInfo.name;
                console.log('✅ JWT Utils: Using name field:', finalName);
            } else if (userInfo.given_name && userInfo.family_name) {
                finalName = `${userInfo.given_name} ${userInfo.family_name}`;
                console.log('✅ JWT Utils: Using given_name + family_name:', finalName);
            } else if (userInfo.given_name) {
                finalName = userInfo.given_name;
                console.log('✅ JWT Utils: Using given_name:', finalName);
            } else if (userInfo.preferred_username) {
                finalName = userInfo.preferred_username;
                console.log('✅ JWT Utils: Using preferred_username:', finalName);
            } else if (userInfo.email) {
                finalName = userInfo.email.split('@')[0];
                console.log('✅ JWT Utils: Using email username:', finalName);
            } else {
                console.log('⚠️ JWT Utils: No name fields found, using fallback');
            }

            console.log('🎯 JWT Utils: Final user name:', finalName);
            return finalName;
        } catch (error) {
            console.error('❌ JWT Utils: Error extracting user name:', error);
            return 'User';
        }
    }
}