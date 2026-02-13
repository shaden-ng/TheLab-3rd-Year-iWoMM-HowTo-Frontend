import {Stack} from "expo-router";
import {MD3DarkTheme, MD3LightTheme, PaperProvider} from "react-native-paper";
import {Colors} from "../constants/Colors";
import {ActivityIndicator, useColorScheme, View} from "react-native";
import {useEffect, useState} from "react";
import {keycloakService} from "../services/keycloak";
import {AuthProvider} from "../utils/authContext";

export default function RootLayout() {
    const colorScheme = useColorScheme();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const paperTheme =
        colorScheme === 'dark'
            ? {...MD3DarkTheme, colors: {...MD3DarkTheme.colors, ...Colors.dark}}
            : {...MD3LightTheme, colors: {...MD3LightTheme.colors, ...Colors.light}};

    useEffect(() => {
        checkAuthStatus();
    }, []);

    const checkAuthStatus = async () => {
        try {
            console.log('🔍 Checking authentication status...');
            const authenticated = await keycloakService.isAuthenticated();
            console.log('📋 Auth status check result:', authenticated);
            setIsAuthenticated(authenticated);
        } catch (error) {
            console.error('❌ Error checking auth status:', error);
            setIsAuthenticated(false);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return (
            <PaperProvider theme={paperTheme}>
                <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                    <ActivityIndicator size="large" color={paperTheme.colors.primary}/>
                </View>
            </PaperProvider>
        );
    }

    return (
        <PaperProvider theme={paperTheme}>
            <AuthProvider>
                <Stack screenOptions={{
                    headerTitle: "Terug",
                    headerStyle: {backgroundColor: paperTheme.colors.backgroundMuted}, // bar color (muted)
                    headerTintColor: paperTheme.colors.foreground, // back arrow color
                }}>
                    <Stack.Screen name="login" options={{headerShown: false, animation: "none"}}/>
                    <Stack.Screen name="(protected)" options={{headerShown: false}}/>
                </Stack>
            </AuthProvider>
        </PaperProvider>
    )
}