import {Redirect, Stack} from "expo-router";
import {useContext} from "react";
import {AuthContext} from "../../utils/authContext";
import {FAB, useTheme} from "react-native-paper";
import {CustomTheme} from "../../constants/Colors";
import FloatingMicButton from "../../components/MicrophoneButton";
import {View, StyleSheet} from "react-native";
import {VoiceContextProvider} from "../../utils/VoiceContextProvider"

export default function ProtectedLayout() {
    const authState = useContext(AuthContext);
    const theme = useTheme<CustomTheme>();

    if (!authState.isLoggedIn) {
        return (
            <Redirect href={"/login"}/>
        )
    }

    return (
        <VoiceContextProvider>
            <View style={styles.container}>
                <Stack screenOptions={{
                    headerBackTitle: "Terug",
                    headerBackVisible: true,
                    headerStyle: {backgroundColor: theme.colors.backgroundMuted}, // bar color (muted)!!
                    headerTintColor: theme.colors.foreground, // back arrow color
                }}>
                    <Stack.Screen
                        name="tutorial"
                        options={{
                            title: "Tutorial",
                        }}
                    />

                    <Stack.Screen
                        name="tutorials"
                        options={{
                            title: "Zoekresultaten",
                        }}
                    />
                    <Stack.Screen
                        name="(tabs)"
                        options={{
                            headerShown: false,
                        }}
                    />

                    <Stack.Screen
                        name="createTutorial"
                        options={{
                            title: "Terug",
                        }}
                    />

                    <Stack.Screen
                        name="premiumPage"
                        options={{
                            headerTitle: "",
                            headerBackVisible: true,
                        }}
                    />


                </Stack>
                <View style={styles.FAB}>
                 <FloatingMicButton/>
                </View>
            </View>
        </VoiceContextProvider>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    FAB: {
        shadowOpacity: 10,
        elevation: 10,
        shadowColor: "rgba(255,255,255,0.14)"
    }
})