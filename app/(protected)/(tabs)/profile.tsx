import {View, StyleSheet, Alert, ActivityIndicator} from "react-native";
import { Button, Text, useTheme } from "react-native-paper";
import {Suspense, useContext, useEffect, useState} from "react";
import { AuthContext } from "../../../utils/authContext";
import { keycloakService } from "../../../services/keycloak/keycloak";
import ThemedView from "../../../components/ThemedView";
import { CustomTheme } from "../../../constants/Colors";
import {User} from "../../../models/user";
import {getCurrentUserInf} from "../../../services/userService";
import {Image} from "react-native";
import UserProfile from "../../../components/UserProfile";


export default function Profile(){
    return (
    <ThemedView>
        <Suspense fallback={<ActivityIndicator size="large"/>}>
            <ProfileContent/>
        </Suspense>
    </ThemedView>
    )
}

function ProfileContent() {
    const authContext = useContext(AuthContext);
    const theme = useTheme<CustomTheme>();
    const [user, setUser] = useState<User | null>(null)
    useEffect(() => {
        getCurrentUserInf().then(setUser)
    }, []);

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

    if (!user) {
        return <ActivityIndicator/>
    }

    return (
            <View style={styles.container}>

                <UserProfile user={user} />
                {/*<Image*/}
                {/*    source={{uri: user.profilePicture}}*/}
                {/*    style={styles.avatar}*/}
                {/*    />*/}

                <Button
                    mode="text"
                    textColor={theme.colors.error}
                    onPress={handleLogout}
                >
                    Log Out
                </Button>

            </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
    }
});