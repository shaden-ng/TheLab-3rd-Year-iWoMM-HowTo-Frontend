import {
    View,
    StyleSheet,
    Alert,
    ActivityIndicator,
    Image,
    ScrollView
} from "react-native";
import {Button, Text, useTheme, Divider, Icon} from "react-native-paper";
import {Suspense, useContext} from "react";
import { AuthContext } from "../../../utils/authContext";
import { keycloakService } from "../../../services/keycloak/keycloak";
import ThemedView from "../../../components/ThemedView";
import { SafeAreaView } from "react-native-safe-area-context";
import PremiumCard from "../../../components/GoToPremiumCard";
import {useGetUser} from "../../../hooks/useUser";
import {useGetPlaybackStats} from "../../../hooks/usePlayback";
import {useVideosAmountLeft} from "../../../hooks/usePlayback";
import {CustomTheme} from "../../../constants/Colors";

export default function Profile() {
    return (
        <ThemedView>
            <Suspense fallback={<ActivityIndicator size="large"/>}>
                <ProfileContent/>
            </Suspense>
        </ThemedView>
    )
}

export function ProfileContent() {
    const authContext = useContext(AuthContext);
    const theme = useTheme<CustomTheme>();

    const {playbackstats} = useGetPlaybackStats();
    const {user} = useGetUser();
    const {amount} = useVideosAmountLeft();

    const handleLogout = async () => {
        try {
            const storedTokens = await keycloakService.getStoredTokens();
            await keycloakService.logout(
                storedTokens?.refreshToken,
                storedTokens?.idToken
            );
            authContext.logOut();
        } catch {
            Alert.alert("Error", "Logout failed.");
        }
    };

    return (
        <ThemedView>
            <SafeAreaView style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={styles.container}>

                <View style={styles.header}>
                    <Image
                        source={{ uri: user.profilePicture }}
                        style={styles.avatar}
                    />

                    <Text style={styles.name}>
                        {user.firstName} {user.lastName}
                    </Text>

                    <Text style={styles.username}>
                        @{user.username}
                    </Text>

                    {user.isPremium && (
                        <Text style={styles.premium}>
                            ⭐ Premium Member
                        </Text>
                    )}

                    <Button
                        mode="outlined"
                        style={{ marginTop: 10 }}
                        onPress={() => {}}
                    >
                        Wijzig Profiel
                    </Button>
                </View>

                <Divider style={{ marginVertical: 20 }} />

                <View style={styles.statsRow}>
                    <Stat label="Bekeken" value={String(playbackstats.uniqueTutorials ?? 0)} />
                    <Stat
                        label="Restered"
                        value={String(
                            amount === -1 ? (
                                <Icon
                                    source="infinity"
                                    size={28}
                                    color={theme.colors.foregroundSecondary}
                                />
                            ) : (
                                amount
                            ))
                        }
                    />
                    <Stat label="Leuk" value={String(playbackstats.likes ?? 0)} />
                </View>

                <Divider style={{ marginVertical: 20 }} />


                {!user.isPremium && (
                    <PremiumCard
                        onUpgrade={() => console.log("premium activated")}
                    />
                )}

                <View style={{ height: 30 }} />

                <Button
                    mode="outlined"
                    onPress={handleLogout}
                    textColor={theme.colors.error}
                >
                    Log Uit
                </Button>

            </ScrollView>
            </SafeAreaView>
        </ThemedView>

    );
}

function Stat({ label, value }: { label: string; value: string }) {
    return (
        <View style={styles.stat}>
            <Text style={styles.statValue}>{value}</Text>
            <Text style={styles.statLabel}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    header: {
        alignItems: "center",
    },
    avatar: {
        width: 140,
        height: 140,
        borderRadius: 70,
        marginBottom: 12,
    },
    name: {
        fontSize: 22,
        fontWeight: "700",
    },
    username: {
        opacity: 0.6,
        marginTop: 4,
    },
    premium: {
        marginTop: 6,
        color: "gold",
        fontWeight: "600",
    },
    statsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    stat: {
        alignItems: "center",
        flex: 1,
    },
    statValue: {
        fontSize: 18,
        fontWeight: "700",
    },
    statLabel: {
        opacity: 0.6,
        marginTop: 4,
    },

    upgradeTitle: {
        fontSize: 18,
        fontWeight: "700",
    },
    upgradeText: {
        marginTop: 6,
        opacity: 0.7,
    },
});