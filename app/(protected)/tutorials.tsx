import ThemedView from "../../components/glass/ThemedView";
import {Icon, Chip, Text, useTheme} from "react-native-paper";
import {ActivityIndicator, StyleSheet, View} from "react-native";
import {Suspense, useEffect, useRef, useState} from "react";
import {useSearchTutorial} from "../../hooks/useTutorial";
import {useLocalSearchParams} from "expo-router";
import {FlatList} from "react-native";
import {CustomTheme} from "../../constants/Colors";
import {useVideosAmountLeft} from "../../hooks/usePlayback";
import PremiumDialog from "../../components/premium/PremiumDialog";
import {extractYoutubeId} from "../../utils/youtube"
import TutorialCard from "../../components/TutorialCard";
import { useRouter } from "expo-router";
import {useVoice} from "../../utils/voiceContext";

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
    const {amount} = useVideosAmountLeft();
    const [premiumDialogVisible, setPremiumDialogVisible] = useState(false);
    const router = useRouter();
    const videos = [
        ...(aiResult ? [aiResult] : []),
        ...tutorials
    ];
    const videosRef = useRef(videos);
    videosRef.current = videos;

    const offset = aiResult ? 1 : 0;

    const { registerHandlers } = useVoice();

    useEffect(() => {
        registerHandlers({
            select: (videoIndex: number) => {
                const realIndex = videoIndex - offset;

                if (videoIndex === 0 && aiResult) {
                    router.push({
                        pathname: "/tutorial",
                        params: { tutorialId: aiResult.id },
                    });
                    return;
                }

                const tutorial = tutorials[realIndex];

                if (!tutorial) {
                    console.log("invalid index");
                    return;
                }

                router.push({
                    pathname: "/tutorial",
                    params: { tutorialId: tutorial.id },
                });
            },
        });

        return () => registerHandlers({}); // cleanup on unmount
    }, [tutorials, aiResult, offset]);

    return (
        <ThemedView>
            <Chip style={[styles.vidAmount, {backgroundColor: theme.colors.backgroundSecondary}]} mode={"flat"}
                  onPress={amount !== -1 ? () => setPremiumDialogVisible(true) : undefined} // no need to show premium add if user is already premium
            >
                <Icon source={"video-image"} size={30} color={theme.colors.foregroundSecondary}/>
                {amount === -1 ? (
                    <Icon
                        source="infinity"
                        size={28}
                        color={theme.colors.foregroundSecondary}
                    />
                ) : (
                    <Text
                        variant="headlineLarge"
                        style={{color: theme.colors.foregroundSecondary}}
                    >
                        {amount}
                    </Text>
                )}
            </Chip>
            <View style={styles.container}>
                {aiResult && (
                    <View>
                        <Text style={[styles.text, {color: theme.colors.primaryForeground}]}>
                            Aanbevolen
                        </Text>
                        <TutorialCard tutorial={aiResult} videoId={extractYoutubeId(aiResult.videoUrl)} />
                    </View>
                )}
                <Text style={[styles.text, {color: theme.colors.primaryForeground}]}>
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
                            <View>
                                {videoId && (
                                    <TutorialCard tutorial={item} videoId={videoId}/>
                                )}
                            </View>
                        );
                    }}
                />
            </View>
            <PremiumDialog visible={premiumDialogVisible} setVisible={setPremiumDialogVisible}/>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: 15,
        paddingHorizontal: 16,
    },
    card: {
        width: "100%",
        marginBottom: 18,
        borderRadius: 18,
        overflow: "hidden",
        elevation: 4,
    },
    thumbnailContainer: {
        position: "relative",
    },
    thumbnailTitle: {
        color: "white",
        fontWeight: "700",
    },
    content: {
        paddingTop: 10,
    },
    chip: {
        position: "absolute",
        bottom: 10,
        left: 10,
        zIndex: 10,
    },
    text: {
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 8,
    },
    listContent: {
        paddingBottom: 500
    },
    titleOverlay: {
        position: "absolute",
        borderBottomStartRadius: 20,
        right: 0,
        paddingVertical: 10,
        paddingHorizontal: 20,
        backgroundColor: "rgba(0,0,0,0.70)",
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
        borderBottomStartRadius: 40,
        zIndex: 100,
        elevation: 10,
    },
    thumbnail: {
        height: 270,
    }
});