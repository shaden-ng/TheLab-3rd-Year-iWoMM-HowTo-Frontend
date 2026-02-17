import {Redirect, Stack} from "expo-router";
import {useContext} from "react";
import {AuthContext} from "../../utils/authContext";

export default function ProtectedLayout() {
    const authState = useContext(AuthContext);

    if(!authState.isLoggedIn) {
        return (
            <Redirect href={"/login"} />
        )
    }

    return (
            <Stack screenOptions={{
                headerShown: false,
            }}
            >
                {/*{!isAuthenticated ? (*/}
                {/*    <>*/}
                {/*        <Stack.Screen name="index" options={{ headerShown: false }} />*/}
                {/*        <Stack.Screen name="register" options={{ headerShown: false }} />*/}
                {/*    </>*/}
                {/*) : (*/}
                {/*    <Stack.Screen name="home" options={{ headerShown: false }} />*/}
                {/*)}*/}
                {/*<Stack.Screen name="register" options={{headerShown: false}}/>*/}
            </Stack>
    )
}