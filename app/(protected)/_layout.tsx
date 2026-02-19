import {Redirect, Stack} from "expo-router";
import {useContext} from "react";
import {AuthContext} from "../../utils/authContext";
import {useTheme} from "react-native-paper";

export default function ProtectedLayout() {
    const authState = useContext(AuthContext);
    const theme = useTheme();
    if(!authState.isLoggedIn) {
        return (
            <Redirect href={"/login"} />
        )
    }

    return (
            <Stack screenOptions={{
                headerBackTitle:"Terug",
                headerBackVisible: true,
                headerStyle: {backgroundColor: theme.colors.background}
            }}>
                <Stack.Screen
                    name="index"
                    options={{
                        headerShown: false,
                    }}
                />

                <Stack.Screen
                    name="tutorial"
                    options={{
                        title: "Tutorial",
                    }}
                    />
                </Stack>
    );
}