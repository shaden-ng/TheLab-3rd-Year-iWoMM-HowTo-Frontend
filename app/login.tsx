import {ActivityIndicator, Alert, StyleSheet, View} from "react-native";
import {router} from "expo-router";
import ThemedView from "../components/ThemedView";
import {Text, useTheme, Icon, Button, PaperProvider} from "react-native-paper"
import {CustomTheme} from "../constants/Colors";
import {useContext, useEffect, useState} from "react";
import {keycloakService, testKeycloakConnection} from "../services/keycloak/keycloak";
import {AuthContext} from "../utils/authContext";
import { Fonts } from '../constants/typography';
import {Inter_400Regular, Inter_700Bold} from "@expo-google-fonts/inter";
import {useFonts} from "expo-font";

export default function Login() {
    const theme = useTheme<CustomTheme>();
    const [isLoading, setIsLoading] = useState(false);
    const authContext = useContext(AuthContext);
    const [fontsLoaded, fontError] = useFonts({
        Inter_400Regular,
        Inter_700Bold,
    });

    console.log('fontsLoaded:', fontsLoaded);
    console.log('fontError:', fontError);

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
        setIsLoading(true);
        try {
            const tokens = await keycloakService.login();
            if (tokens) {
                authContext.logIn()
            } else {
                console.log('Login failed - no tokens received');
            }
        } catch (error) {
            console.error('Login error:', error);
            console.error('Full error:', JSON.stringify(error, null, 2));
            Alert.alert('Error', 'An unexpected error occurred during login.');
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return (
            <PaperProvider theme={theme}>
                <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                    <ActivityIndicator size="large" color={theme.colors.primary}/>
                </View>
            </PaperProvider>
        );
    }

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

            <Button onPress={handleLogin} mode={"contained"} buttonColor={theme.colors.backgroundMuted}
            >
                <Text style={{
                    padding: 15,
                    color: theme.colors.foreground,
                    fontSize: 20
                }}
                > Log In <Icon size={20} source={"arrow-right"} color={theme.colors.foreground} />
                </Text>
            </Button>

            <Button onPress={handleLogin}>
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