import {StyleSheet, useColorScheme} from "react-native";
import {Stack} from "expo-router";
import {Colors} from "../constants/Colors";

const RootLayout = () => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? "light"];

    return (
        <Stack screenOptions={{
            headerTitle: "", // no title
            headerStyle: { backgroundColor: theme.backgroundMuted }, //bar color
            headerTintColor: theme.foreground, // back arrow color
        }}
        >
            <Stack.Screen name="index" options={{headerShown: false}} />
        </Stack>
    )
}

export default RootLayout

const styles = StyleSheet.create({})
