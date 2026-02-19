import {Stack} from "expo-router";
import {MD3DarkTheme, MD3LightTheme, PaperProvider} from "react-native-paper";
import {Colors} from "../constants/Colors";
import {ActivityIndicator, useColorScheme, View} from "react-native";
import {Suspense, useEffect, useState} from "react";
import {keycloakService} from "../services/keycloak/keycloak";
import {AuthProvider} from "../utils/authContext";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function RootLayout() {
    const colorScheme = useColorScheme();
    const [, setIsAuthenticated] = useState(false);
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
            const authenticated = await keycloakService.isAuthenticated();
            setIsAuthenticated(authenticated);
        } catch (error) {
            console.error('Error checking auth status:', error);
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
        <QueryClientProvider client={queryClient}>
            <PaperProvider theme={paperTheme}>
                <AuthProvider>
                    <Stack screenOptions={{
                        headerShown: false,
                    }}>
                        <Stack.Screen name="login" options={{animation: "none"}}/>
                    </Stack>
                </AuthProvider>
            </PaperProvider>
        </QueryClientProvider>

    )
}