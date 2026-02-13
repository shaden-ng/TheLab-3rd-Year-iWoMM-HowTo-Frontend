export interface UserInfo {
    name: string;
    email: string;
    preferred_username?: string;
    given_name?: string;
    family_name?: string;
    sub?: string;
}

export class JWTUtils {
    static decodeToken(token: string): any {
        try {

            const parts = token.split('.');
            console.log('📋 JWT Utils: Token parts count:', parts.length);

            if (parts.length !== 3) {
                console.error('JWT Utils: Invalid token format - expected 3 parts, got', parts.length);
                return null;
            }

            const [header, payload, signature] = parts;

            const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');

            const jsonPayload = decodeURIComponent(
                atob(base64)
                    .split('')
                    .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                    .join('')
            );

            const decoded = JSON.parse(jsonPayload);

            // Log specific user-related claims
            const userClaims = ['name', 'given_name', 'family_name', 'email', 'preferred_username', 'sub'];
            userClaims.forEach(claim => {
                if (decoded[claim]) {
                    console.log(`👤 JWT Utils: ${claim} =`, decoded[claim]);
                }
            });

            return decoded;
        } catch (error) {
            console.error('JWT Utils: Error decoding JWT token:', error);
            return null;
        }
    }


    //Extract user information from JWT token
    static extractUserInfo(token: string): UserInfo | null {
        try {
            const decoded = this.decodeToken(token);
            if (!decoded) {
                console.error('JWT Utils: Token decode failed, cannot extract user info');
                return null;
            }
            // Log name-related fields specifically
            const nameFields = ['name', 'given_name', 'family_name', 'preferred_username', 'email'];
            nameFields.forEach(field => {
                if (decoded[field]) {
                    console.log(`📋 JWT Utils: Found ${field} = "${decoded[field]}"`);
                } else {
                    console.log(`📋 JWT Utils: No ${field} found`);
                }
            });

            return {
                name: decoded.name || decoded.preferred_username || decoded.email || 'User',
                email: decoded.email || '',
                preferred_username: decoded.preferred_username,
                given_name: decoded.given_name,
                family_name: decoded.family_name,
                sub: decoded.sub,
            };
        } catch (error) {
            console.error('JWT Utils: Error extracting user info from token:', error);
            return null;
        }
    }

    //Extract user name from JWT token with fallbacks
    static extractUserName(token: string): string {
        try {
            const userInfo = this.extractUserInfo(token);
            let finalName = 'User';

            if (!userInfo) {
                console.log('⚠️ JWT Utils: No user info extracted, returning fallback name');
                return finalName;
            }

            // Try different name fields in order of preference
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
            return finalName;
        } catch (error) {
            console.error('❌ JWT Utils: Error extracting user name:', error);
            return 'User';
        }
    }
}