import {Button, Text} from "react-native-paper";
import {Alert, StyleSheet, View} from "react-native";
import ThemedView from "../../components/ThemedView";
import {useContext, useState} from "react";
import ThemedSearchBar from "../../components/ThemedSearchBar";
import GlassCard from "../../components/glass/GlassCard";
import {keycloakService} from "../../services/keycloak/keycloak";
import {AuthContext} from "../../utils/authContext";
import {router} from "expo-router";

export default function Index() {
    const authContext = useContext(AuthContext);
    const [search, setSearch] = useState("")
    const handleSubmit = () => {
        router.push({
            pathname: "/tutorial",
            params: { videoId: "wUi4E4IACfQ"},
        });
    };

    const handleLogout = async () => {
        try {
            console.log("🚪 Logging out user...");

            // Get refresh token (if available) to revoke it
            const storedTokens = await keycloakService.getStoredTokens();
            const refreshToken = storedTokens?.refreshToken;

            // Call KeycloakService logout
            await keycloakService.logout(storedTokens?.refreshToken, storedTokens?.idToken);
            authContext.logOut();
        } catch (error) {
            console.error("Logout failed:", error);
            Alert.alert("Error", "Logout failed. Please try again.");
        }
    };

    const handleSearch= () => {

    }

    return (
        <ThemedView>
            <View style={{ flex: 1, marginVertical: 175, justifyContent: "flex-start", alignItems: "center", paddingHorizontal: 16, paddingVertical: 1 }}>
                <GlassCard>
                    <Text style={{fontSize: 19, fontWeight: "800", color: "rgba(0,0,0,0.65)", marginBottom: 35}}>Welk probleem wil je oplossen?</Text>
                    <ThemedSearchBar style={{flex: 1, marginVertical:150, marginBottom:16, justifyContent: "flex-end", alignItems: "center"}} placeholder={"Zoekopdracht..."} onChangeText={setSearch} value={search}></ThemedSearchBar>
                    <Button style={{
                        alignSelf: "center",


                    }}
                            mode={"outlined"}
                            icon={"arrow-right"}
                            onPress={handleSubmit}
                    >
                        Zoek
                    </Button>
                </GlassCard>
                <Button mode={"outlined"} onPress={handleLogout} style={styles.logoutButton}>
                    Log Out
                </Button>
            </View>
        </ThemedView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "space-between",
    },
    logoutButton: {
        position: "absolute",
        top: 600,
        left: 250
    }
})
