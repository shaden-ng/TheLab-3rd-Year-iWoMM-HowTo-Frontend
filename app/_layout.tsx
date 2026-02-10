import {StyleSheet, View, Text} from "react-native";
import {Slot, Stack} from "expo-router";

const RootLayout = () => {
    return (
        <Stack screenOptions={{
            headerTitle: "",
            headerStyle: { backgroundColor: "#ddd" }, //bar color
            headerTintColor: "#333", // back arrow color
        }}
        >
            <Stack.Screen name="index" options={{headerShown: false}} />
        </Stack>
    )
}

export default RootLayout

const styles = StyleSheet.create({})
