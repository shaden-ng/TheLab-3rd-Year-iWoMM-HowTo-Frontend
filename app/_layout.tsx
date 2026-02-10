import {Stack} from "expo-router";
import { theme} from "../constants/Colors";
import {PaperProvider} from "react-native-paper";

function RootLayout() {

    return (
        <PaperProvider theme={theme}>
            <Stack screenOptions={{
                headerTitle: "", // no title
                headerStyle: {backgroundColor: theme.colors.backgroundMuted}, //bar color (muted)
                headerTintColor: theme.colors.foreground, // back arrow color
            }}
            >
                <Stack.Screen name="index" options={{headerShown: false}}/>
            </Stack>
        </PaperProvider>
    )
}

export default RootLayout