import {
    View,
    StyleSheet,
    ActivityIndicator,
    Image,
    ScrollView, Pressable
} from "react-native";
import {Button, Text, useTheme, Divider, TextInput, FAB} from "react-native-paper";
import {Suspense, useContext, useState} from "react";
import {AuthContext} from "../../../utils/authContext";
import {keycloakService} from "../../../services/keycloak/keycloak";
import ThemedView from "../../../components/glass/ThemedView";
import {SafeAreaView} from "react-native-safe-area-context";
import PremiumCard from "../../../components/premium/PremiumCard";
import {useGetUser} from "../../../hooks/useUser";
import {useGetPlaybackStats} from "../../../hooks/usePlayback";
import {useVideosAmountLeft} from "../../../hooks/usePlayback";
import {CustomTheme} from "../../../constants/Colors";
import {useUpdateProfile} from "../../../hooks/useUpdateProfile";
import {chooseProfilePicture} from "../../../services/imageService";
import {useRouter} from "expo-router";
import Stat from "../../../components/Stat"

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

    const {updateProfile} = useUpdateProfile();
    const [localImage, setLocalImage] = useState<string | null>(null);
    const {playbackStats} = useGetPlaybackStats();
    const {user} = useGetUser();
    const {amount} = useVideosAmountLeft();
    const [isEditing, setIsEditing] = useState(false);
    const [username, setUsername] = useState(user.username);
    const router = useRouter();

    const handleChangePhoto = async () => {
        const uri = await chooseProfilePicture();

        if (uri) {
            setLocalImage(String(uri));
            await updateProfile({
                profilePicture: uri
            });
        }
    };

    const handleLogout = async () => {
        const storedTokens = await keycloakService.getStoredTokens();
        await keycloakService.logout(
            storedTokens?.refreshToken,
            storedTokens?.idToken
        );
        authContext.logOut();
    };

    const handleAddTutorial = () => {
        router.push({
            pathname: "/createTutorial",
        })
    };

    return (
        <ThemedView>
            <SafeAreaView style={{flex: 1}}>
                <ScrollView contentContainerStyle={styles.container}>
                    {user.isCreator && (
                        <FAB
                            icon={"movie-open-plus"}
                            color={theme.colors.foreground}
                            style={[styles.fab, {backgroundColor: theme.colors.warning}]}
                            onPress={handleAddTutorial}
                        />
                    )}

                    <View style={styles.header}>
                        <Pressable onPress={handleChangePhoto} hitSlop={10}>
                            <Image
                                source={{uri: localImage ?? user.profilePicture}}
                                style={styles.image}
                            />
                        </Pressable>

                        <Text style={styles.name}>
                            {user.firstName} {user.lastName}
                        </Text>

                        {isEditing ? (
                            <TextInput
                                value={username}
                                onChangeText={setUsername}
                                style={{width: 200}}
                            />
                        ) : (
                            <Text style={styles.username}>@{user.username}</Text>
                        )}

                        {user.isPremium && (
                            <Text style={styles.premium}>
                                ⭐ Premium Member
                            </Text>
                        )}

                        <View style={styles.buttonRow}>
                            <Button
                                mode="outlined"
                                style={[styles.headerButton, {flex: 1, marginRight: 5}]}
                                textColor={theme.colors.foregroundSecondary}
                                onPress={async () => {
                                    if (isEditing) {
                                        await updateProfile({username});
                                    }
                                    setIsEditing(!isEditing);
                                }}
                            >
                                {isEditing ? "Opslaan" : "Profiel Bewerken"}
                            </Button>
                            <Button
                                mode="contained-tonal"
                                style={[styles.headerButton, {
                                    flex: 1,
                                    marginLeft: 5,
                                    backgroundColor: theme.colors.error
                                }]}
                                onPress={handleLogout}
                                textColor={theme.colors.foreground}
                            >
                                Afmelden
                            </Button>
                        </View>
                    </View>

                    <Divider style={{marginVertical: 20}}/>

                    <View style={styles.statsRow}>
                        <Stat label="Bekeken" value={String(playbackStats.uniqueTutorials ?? 0)}/>
                        <Stat
                            label="Restered"
                            value={String(amount)}
                            isInfinity={amount === -1}
                        />
                        <Stat label="Likes" value={String(playbackStats.likes ?? 0)}/>
                    </View>

                    <Divider style={{marginVertical: 20}}/>


                    {!user.isPremium && !user.isCreator && (
                        <PremiumCard/>
                    )}

                    <View style={{height: 30}}/>


                    {!user.isCreator && (
                        <Button
                            mode="outlined"
                            onPress={() => {
                            }}
                            buttonColor={theme.colors.warning}
                            textColor={theme.colors.foreground}
                            style={{marginVertical: 10, marginHorizontal: 20}}
                        >
                            Word Creator
                        </Button>
                    )}

                </ScrollView>
            </SafeAreaView>
        </ThemedView>

    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    header: {
        alignItems: "center",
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
    upgradeTitle: {
        fontSize: 18,
        fontWeight: "700",
    },
    upgradeText: {
        marginTop: 6,
        opacity: 0.7,
    },
    image: {
        width: 140,
        height: 140,
        borderRadius: 70,
        marginBottom: 12,
    },
    buttonRow: {
        flexDirection: "row",
        marginTop: 10,
        width: "100%",
    },
    headerButton: {
        borderRadius: 10,
        height: 40,
    },
    fab: {
        position: 'absolute',
        marginRight: 16,
        right: 0,
        top: 0,
        borderRadius: 40
    },
});