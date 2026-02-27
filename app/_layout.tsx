import {Stack} from "expo-router";
import {configureFonts, MD3DarkTheme, MD3LightTheme, PaperProvider} from "react-native-paper";
import {Colors} from "../constants/Colors";
import {ActivityIndicator, useColorScheme, View} from "react-native";
import {useEffect, useState} from "react";
import {keycloakService} from "../services/keycloak/keycloak";
import {AuthProvider} from "../utils/authContext";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold} from "@expo-google-fonts/inter";
import {useFonts} from "expo-font";
import {ExpoSpeechRecognitionModule} from "expo-speech-recognition";

const queryClient = new QueryClient();
const fontConfig = {fontFamily: 'Inter_400Regular'};

export default function RootLayout() {
    const colorScheme = useColorScheme();
    const [, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const [fontsLoaded] = useFonts({
        Inter_400Regular,
        Inter_500Medium,
        Inter_600SemiBold,
        Inter_700Bold,
    });

    const paperTheme =
        colorScheme === 'dark'
            ? {
                ...MD3DarkTheme,
                colors: {...MD3DarkTheme.colors, ...Colors.dark},
                fonts: configureFonts({config: fontConfig})
            }
            : {
                ...MD3LightTheme,
                colors: {...MD3LightTheme.colors, ...Colors.light},
                fonts: configureFonts({config: fontConfig})
            };

    useEffect(() => {
        checkAuthStatus();
    }, []);

    useEffect(() => {
        ExpoSpeechRecognitionModule.requestPermissionsAsync();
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

    if (isLoading || !fontsLoaded) {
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
                    <Stack screenOptions={{headerShown: false,}}>
                        <Stack.Screen name="login" options={{animation: "none"}}/>
                    </Stack>
                </AuthProvider>
            </PaperProvider>
        </QueryClientProvider>
    )
}