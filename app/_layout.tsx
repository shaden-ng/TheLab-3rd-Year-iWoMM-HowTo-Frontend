import {Stack} from "expo-router";
import {MD3DarkTheme, MD3LightTheme, PaperProvider} from "react-native-paper";
import {useColorScheme} from "react-native";
import {Colors} from "../constants/Colors";

const LightTheme = {
    ...MD3LightTheme,
    colors: Colors.light,
}

const DarkTheme = {
    ...MD3DarkTheme,
    colors: Colors.dark,
}


function RootLayout() {
    const colorScheme = useColorScheme();
    const theme = colorScheme === "dark" ? DarkTheme : LightTheme;

    const paperTheme =
        colorScheme === 'dark'
            ? { ...MD3DarkTheme, colors: {...MD3DarkTheme.colors, ...Colors.dark}}
            : { ...MD3LightTheme, colors: {...MD3LightTheme.colors, ...Colors.light} };

    return (
        <PaperProvider theme={paperTheme}>
            <Stack screenOptions={{
                headerBackTitle: "Terug",
                headerTitle: "",
                headerStyle: {backgroundColor: theme.colors.backgroundMuted}, // bar color (muted)
                headerTintColor: theme.colors.foreground, // back arrow color
            }}
            >
                <Stack.Screen name="index" options={{headerShown: false}}/>
            </Stack>
        </PaperProvider>
    )
}

export default RootLayout