import { View, StyleSheet, Alert } from "react-native";
import { Button, Text, useTheme } from "react-native-paper";
import {useContext, useEffect, useState} from "react";
import { AuthContext } from "../../../utils/authContext";
import { keycloakService } from "../../../services/keycloak/keycloak";
import ThemedView from "../../../components/ThemedView";
import { CustomTheme } from "../../../constants/Colors";

export default function Profile() {
    const authContext = useContext(AuthContext);
    const theme = useTheme<CustomTheme>();

    const handleLogout = async () => {
        try {
            const storedTokens = await keycloakService.getStoredTokens();

            await keycloakService.logout(
                storedTokens?.refreshToken,
                storedTokens?.idToken
            );

            authContext.logOut();
        } catch (error) {
            Alert.alert("Error", "Logout failed. Please try again.");
        }
    };

    useEffect(() => {

    }, []);

    return (
        <ThemedView>
            <View style={styles.container}>

                <Text style={styles.title}>Your Profile</Text>

                <View style={styles.spacer} />

                <Button
                    mode="text"
                    textColor={theme.colors.error}
                    onPress={handleLogout}
                >
                    Log Out
                </Button>

            </View>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
    },

    title: {
        fontSize: 22,
        fontWeight: "700",
    },

    spacer: {
        flex: 1,
    },
});