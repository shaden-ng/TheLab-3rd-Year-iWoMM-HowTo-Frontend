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

            if (parts.length !== 3) {
                console.error('JWT Utils: Invalid token format - expected 3 parts, got', parts.length);
                return null;
            }

            const [payload] = parts;

            const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');

            const jsonPayload = decodeURIComponent(
                atob(base64)
                    .split('')
                    .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                    .join('')
            );

            return JSON.parse(jsonPayload);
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
                return finalName;
            }

            // Try different name fields in order of preference
            if (userInfo.name) {
                finalName = userInfo.name;
            } else if (userInfo.given_name && userInfo.family_name) {
                finalName = `${userInfo.given_name} ${userInfo.family_name}`;
            } else if (userInfo.given_name) {
                finalName = userInfo.given_name;
            } else if (userInfo.preferred_username) {
                finalName = userInfo.preferred_username;
            } else if (userInfo.email) {
                finalName = userInfo.email.split('@')[0];
            } else {
            }

            return finalName;
        } catch (error) {
            console.error('JWT Utils: Error extracting user name:', error);
            return 'User';
        }
    }
}