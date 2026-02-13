import {Alert, StyleSheet, View} from "react-native";
import {Link, router} from "expo-router";
import ThemedView from "../components/ThemedView";
import {Text, useTheme, Icon, Button} from "react-native-paper"
import type {CustomTheme} from "../constants/Colors";
import {useContext, useEffect, useState} from "react";
import {keycloakService, testKeycloakConnection} from "../services/keycloak";
import {AuthContext} from "../utils/authContext";

export default function Login() {
    const theme = useTheme<CustomTheme>();
    const [isLoading, setIsLoading] = useState(false);
    const authContext = useContext(AuthContext);

    useEffect(() => {
        testKeycloakConnection();

        // Check if already authenticated
        const checkAuth = async () => {
            const authenticated = await keycloakService.isAuthenticated();
            if (authenticated) {
                router.replace('/'); //maybe /(protected)/index
            }
        };

        checkAuth();
    }, [router]);

    const handleLogin = async () => {
        console.log('🎯 Login button pressed');
        setIsLoading(true);
        try {
            console.log('🔄 Starting Keycloak authentication...');
            const tokens = await keycloakService.login();

            console.log('🎪 Authentication result received:', tokens ? 'Success' : 'Failed');

            if (tokens) {
                console.log('✅ Login successful, tokens received');
                console.log('🔑 Access token length:', tokens.accessToken.length);
                console.log('🔄 Refresh token available:', !!tokens.refreshToken);
                console.log('🎫 Token type:', tokens.tokenType);
                console.log('⏱️ Expires in:', tokens.expiresIn);

                authContext.logIn()
            } else {
                console.log('❌ Login failed - no tokens received');
                Alert.alert('Error', 'Login failed. Please check console for details.');
            }
        } catch (error) {
            console.error('❌ Login error:', error);
            console.error('📋 Full error:', JSON.stringify(error, null, 2));
            Alert.alert('Error', 'An unexpected error occurred during login.');
        } finally {
            console.log('🔄 Loading state reset');
            setIsLoading(false);
        }
    };

    return (
        <ThemedView style={styles.container}>
            <View style={{position: "relative", marginTop: 100}}>
                <Text style={[styles.subtitle, {top: -10, color: theme.colors.primaryForeground}]}>Join the</Text>
                <Text style={[styles.title, {color: theme.colors.foregroundSecondary}]}>HowTo</Text>
                <Text style={[styles.subtitle, {
                    bottom: -10,
                    right: 1,
                    color: theme.colors.primaryForeground
                }]}>Community</Text>
            </View>

            <Button onPress={handleLogin}
            >
                <Text style={{
                    marginTop: 15,
                    color: theme.colors.foreground,
                    fontSize: 25
                }}
                > Log In <Icon size={20} source={"arrow-right"} color={theme.colors.foreground}
                                 allowFontScaling={true}/> </Text>
            </Button>

            <Button onPress={handleLogin}
            >
                <Text style={[
                    styles.link,
                    {
                        color: theme.colors.foregroundSecondary,
                        borderColor: theme.colors.foregroundSecondary
                    }]
                }>
                    Nog geen account? Hier Aanmelden.
                </Text>
            </Button>
        </ThemedView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "space-around"
    },
    title: {
        fontWeight: "bold",
        fontSize: 70,
    },
    subtitle: {
        position: "absolute",
        fontSize: 20
    },
    link: {
        marginVertical: 10,
        borderBottomWidth: 1,
    }
})