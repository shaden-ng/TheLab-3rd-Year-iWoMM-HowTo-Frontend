import ThemedView from "../../components/glass/ThemedView";
import {Icon, Card, Chip, IconButton, Text, useTheme, Button} from "react-native-paper";
import {ActivityIndicator, StyleSheet, View} from "react-native";
import {Suspense, useState} from "react";
import {useSearchTutorial} from "../../hooks/useTutorial";
import {useLocalSearchParams, useRouter} from "expo-router";
import {FlatList} from "react-native";
import {CustomTheme} from "../../constants/Colors";
import {useVideosAmountLeft} from "../../hooks/usePlayback";
import PremiumDialog from "../../components/premium/PremiumDialog";
import {extractYoutubeId, youtubeThumbnailMaker} from "../../utils/youtube"

export default function Tutorials() {
    return (
        <ThemedView>
            <Suspense fallback={<ActivityIndicator size="large"/>}>
                <TutorialList/>
            </Suspense>
        </ThemedView>
    )
}

function TutorialList() {
    const {query} = useLocalSearchParams<{ query: string }>();
    const theme = useTheme<CustomTheme>();
    const {tutorials, aiResult} = useSearchTutorial(query);
    const router = useRouter();
    const {amount} = useVideosAmountLeft();
    const [premiumDialogVisible, setPremiumDialogVisible] = useState(false);

    //convert ai results into video cards:
    // const aiVideos = aiResults.map((r, i) => ({
    //     id: `ai-${i}`,
    //     creatorId: null,
    //     query: r.text,
    //     description: r.text,
    //     videoUrl: r.video,
    //     theme: "AI",
    //     materials: [],
    //     isApproved: true
    // }))

    return (
        <ThemedView>
            <Chip style={[styles.vidAmount, {backgroundColor: theme.colors.backgroundSecondary}]} mode={"flat"}
                  onPress={amount !== -1 ? () => setPremiumDialogVisible(true) : undefined} // no need to show premium add if user is already premium
            >
                <Icon source={"video-image"} size={30} color={theme.colors.foregroundSecondary}/> {/*video-check-outline, video-outline, youtube    */}
                {amount === -1 ? (
                    <Icon
                        source="infinity" // or diamond-stone, heart-plus, heart-plus-outline, heart-outline, key-outline, key-variant, lock-open-outline, star-check, trophy-variant-outline, trophy-variant
                        size={28}
                        color={theme.colors.foregroundSecondary}
                    />
                ) : (
                    <Text
                        variant="headlineLarge"
                        style={{ color: theme.colors.foregroundSecondary }}
                    >
                        {amount}
                    </Text>
                )}
            </Chip>
            <View style={styles.container}>
                {aiResult && (
                    <>
                        <Text style={[styles.text, {color: theme.colors.primaryForeground}]}>
                            AI aanbeveling
                        </Text>

                        <Card
                            style={[styles.card, {backgroundColor: theme.colors.card, borderColor: theme.colors.border, borderWidth: 1}]}
                            mode="contained"
                            onPress={() => {
                                if (aiResult.tutorialId) {
                                    router.push({
                                        pathname: "/tutorial",
                                        params: { tutorialId: aiResult.tutorialId }
                                    })
                                }
                            }}
                        >
                            <Card.Title
                                title={aiResult.text}
                                titleVariant="titleMedium"
                                titleStyle={{fontWeight: "bold", color: theme.colors.black}}
                            />

                            <View>
                                <Card.Cover
                                    source={{
                                        uri: youtubeThumbnailMaker(extractYoutubeId(aiResult.video))
                                    }}
                                />

                                <View style={styles.overlay}>
                                    <IconButton
                                        icon="play-circle-outline"
                                        size={60}
                                        iconColor="white"
                                    />
                                </View>
                            </View>

                            <Card.Content>
                                <Text>{aiResult.text}</Text>
                            </Card.Content>
                        </Card>
                    </>
                )}
                <Text style={[ styles.text, {color: theme.colors.primaryForeground}]}>
                    Relevante video's
                </Text>
                <FlatList
                    data={tutorials}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    renderItem={({item}) => {
                        const videoId = item.videoUrl
                            ? extractYoutubeId(item.videoUrl)
                            : null;

                        return (
                            <Card
                                style={[styles.card, {backgroundColor: theme.colors.card, borderColor: theme.colors.border, borderWidth: 1}]}
                                mode="contained"
                                onPress={() =>
                                    item.videoUrl &&
                                    router.push({
                                        pathname: "/tutorial",
                                        params: {tutorialId: item.id},
                                    })
                                }
                            >
                                <Card.Title titleVariant={"titleMedium"} title={item.title}  titleStyle={{
                                                fontWeight: "bold",
                                                color: theme.colors.black
                                            }}
                                />

                                {videoId && (
                                    <View>
                                        <Card.Cover
                                            source={{
                                                uri: youtubeThumbnailMaker(videoId),
                                            }}
                                        />

                                        <View style={styles.overlay}>
                                            <IconButton
                                                icon="play-circle-outline"
                                                size={60}
                                                iconColor="white"
                                            />
                                        </View>
                                    </View>
                                )}
                                <Card.Content>
                                    <Text>
                                        {item.description}
                                    </Text>
                                    <Text>Materials: {item.materials.length}</Text>
                                    <Text>
                                        Approved: {item.isApproved ? "Yes" : "No"}
                                    </Text>
                                </Card.Content>
                            </Card>
                        );
                    }}
                />
            </View>
            <Button  style={styles.tempButton} onPress={() => {router.push({pathname: "/createTutorial"})}}>
                Add Tutorial
            </Button>
            <PremiumDialog visible={premiumDialogVisible} setVisible={setPremiumDialogVisible} />
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    card: {
        width: "100%",
        height: 240,
        marginBottom: 16,
        borderRadius: 12,
        overflow: "hidden",
        elevation: 3,
    },
    container: {
        marginTop: 30,
        paddingHorizontal: 16,
    },
    text: {
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 8,
    },
    listContent: {
        paddingBottom: 200
    },
    overlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.5)", // subtle dark overlay
    },
    vidAmount: {
        position: "absolute",
        right: 0,
        paddingVertical: 5,
        borderRadius: 0,
        borderBottomStartRadius: 40
    },
    tempButton: {
        position: "absolute",
    },
});