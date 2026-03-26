import {useState, useCallback, useRef, Suspense, useEffect} from "react";
import {
    View,
    ActivityIndicator,
    TouchableOpacity,
    FlatList,
    Animated,
    Dimensions,
    StyleSheet,
    ScrollView
} from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import {useLocalSearchParams} from "expo-router";
import ThemedView from "../../components/glass/ThemedView";
import ThemedVideoMenu from "../../components/video/ThemedVideoMenu";
import {Icon, List, Text, useTheme} from "react-native-paper";
import {CustomTheme} from "../../constants/Colors";
import {useWatchVideo} from "../../hooks/usePlayback";
import {useGetVideoChapters, useGetTutorial} from "../../hooks/useTutorial";
import {formatTime, parseTimeString} from "../../utils/videoUtils";
import PremiumDialog from "../../components/premium/PremiumDialog";
import EngagementBar from "../../components/video/EngagementBar";
import {extractYoutubeId} from "../../utils/youtube"
import {useVoice} from "../../utils/voiceContext";
import TutorialHeader from "../../components/video/TutorialHeader";
import {Linking} from "react-native";
import {useVideoPlayer, VideoView} from "expo-video";

export default function Tutorial() {
    return (
        <ThemedView>
            <Suspense fallback={<ActivityIndicator size="large"/>}>
                <TutorialContent/>
            </Suspense>
        </ThemedView>
    );
}

export function TutorialContent() {
    const {tutorialId} = useLocalSearchParams<{ tutorialId: string }>();
    const {tutorial} = useGetTutorial(tutorialId);
    const theme = useTheme<CustomTheme>();
    const [playing, setPlaying] = useState(false);
    const {playback} = useWatchVideo();
    const [dialogVisible, setDialogVisible] = useState(false);
    const [blocked, setBlocked] = useState(false);
    const {videoChapters} = useGetVideoChapters(tutorialId);
    const [chaptersVisible, setChaptersVisible] = useState(false);
    const screenHeight = Dimensions.get("window").height;
    const slideAnim = useRef(new Animated.Value(screenHeight)).current;
    const width = Dimensions.get("window").width;
    const height = (width / 16) * 9;
    const {registerHandlers} = useVoice();
    const [expanded, setExpanded] = useState(true);
    const handlePress = () => setExpanded(!expanded);

    const expoVideoPlayer = !tutorial.isYoutubeVideo
        ? useVideoPlayer(tutorial.videoUrl, p => {
            p.loop = false;
            if (playing && !blocked) p.play();
        })
        : null;

    const onStateChange = useCallback(async (state: string) => {
        if (state === "ended") {
            setPlaying(false);
        }
    }, []);

    const playerRef = useRef<any>(null);

    const checkDailyLimit = async (): Promise<boolean> => {
        try {
            await playback(tutorialId);
            return true;
        } catch (e) {
            setBlocked(true);
            return false;
        }
    };

    const handleBlocked = useCallback(() => {
        setDialogVisible(true);
        setPlaying(false);
    }, []);

    const onTogglePlay = useCallback(async () => {
        const isBlocked = await checkDailyLimit();
        if (!isBlocked) return handleBlocked();

        setPlaying(prev => !prev);
    }, [checkDailyLimit, handleBlocked]);

    const onSeekBy = useCallback(async (seconds: number) => {
        const isBlocked = await checkDailyLimit();
        if (!isBlocked) return handleBlocked();
        if (!playerRef.current) return;

        const currentTime = await playerRef.current.getCurrentTime();
        const target = Math.max(0, currentTime + seconds);
        await playerRef.current.seekTo(target, true);
        setPlaying(true);
    }, [checkDailyLimit, handleBlocked]);


    const onRestart = useCallback(async () => {
        const isBlocked = await checkDailyLimit();
        if (!isBlocked) return handleBlocked();

        if (!playerRef.current) return;
        await playerRef.current.seekTo(0, true);
        setPlaying(true);
    }, [checkDailyLimit, handleBlocked]);


    useEffect(() => {
        registerHandlers({
            play: onTogglePlay,
            pause: () => setPlaying(false),
            toggle: onTogglePlay,
            restart: onRestart,
            seekBy: onSeekBy,
            goToChapter: async (chapterIndex: number) => {
                if (!videoChapters || videoChapters.length <= chapterIndex || chapterIndex < 0) return;

                const allowed = await checkDailyLimit();
                if (!allowed) return handleBlocked();

                const chapter = videoChapters[chapterIndex];

                if (!playerRef.current) return;
                await playerRef.current.seekTo(parseTimeString(chapter.startTime), true);
                setPlaying(true);
            },
        });

        return () => registerHandlers({}); // cleanup when leaving screen
    }, [onTogglePlay, onRestart, onSeekBy, handleBlocked, videoChapters, checkDailyLimit]);


    const handleShowChapters = () => {
        if (!chaptersVisible) {
            setChaptersVisible(true);
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(slideAnim, {
                toValue: screenHeight,
                duration: 300,
                useNativeDriver: true,
            }).start(() => setChaptersVisible(false));
        }
    };
    return (
        <ThemedView style={{flex: 1}}>
            {tutorial.isYoutubeVideo ? (
                <YoutubePlayer
                    ref={playerRef}
                    height={height}
                    play={playing && !blocked}
                    videoId={extractYoutubeId(tutorial.videoUrl)}
                    onChangeState={onStateChange}
                    initialPlayerParams={{playsInline: true}}
                    webViewProps={{
                        allowsInlineMediaPlayback: true,
                        mediaPlaybackRequiresUserAction: false,
                    }}
                />
            ) : (
                <VideoView
                    style={{width, height}}
                    player={expoVideoPlayer}
                    fullscreenOptions={{enable: true}}
                    allowsPictureInPicture
                    buttonOptions={{
                        showNext: false,
                        showPrevious: false,
                        // showPlayPause: false,
                        showSeekBackward: false,
                        showSeekForward: false,
                    }}
                    playsInline={true}
                />
            )}

            <ScrollView
                style={{flex: 1}}
                contentContainerStyle={{paddingBottom: 300}}
                showsVerticalScrollIndicator={false}
            >
                <TutorialHeader
                    title={tutorial.title}
                    theme={tutorial.theme}
                    description={tutorial.description}
                >
                    <View style={{flexDirection: "row", justifyContent: "space-between", marginTop: 16}}>
                        {videoChapters && videoChapters.length > 0 && (
                            <TouchableOpacity
                                onPress={handleShowChapters}
                                activeOpacity={0.8}
                                style={{
                                    flexDirection: "row",
                                    alignItems: "center",
                                    paddingHorizontal: 14,
                                    paddingVertical: 8,
                                    borderRadius: 20,
                                    backgroundColor: theme.colors.primary + "20", // subtle tint
                                    borderWidth: 1,
                                    borderColor: theme.colors.primary + "40",
                                }}
                            >
                                <Icon
                                    source="format-list-bulleted"
                                    size={18}
                                    color={theme.colors.primary}
                                />
                                <Text
                                    style={{
                                        color: theme.colors.primary,
                                    }}
                                >
                                    Toon Chapters
                                </Text>
                            </TouchableOpacity>
                        )}
                        <EngagementBar tutorialId={tutorial.id}/>
                    </View>

                </TutorialHeader>

                <View style={{marginTop: 16}}>
                    <List.Accordion
                        title="Materialen"
                        expanded={expanded}
                        onPress={handlePress}
                        left={props => <List.Icon {...props} icon="hammer-screwdriver"/>}
                    >
                        {tutorial.materials.map((material, index) => {
                            const hasUrl = material.url && material.url.trim() !== "";
                            return (
                                <View key={index} style={{
                                    backgroundColor: theme.colors.background,
                                    borderColor: theme.colors.card,
                                    borderWidth: 1
                                }}>
                                    {hasUrl ? (
                                        <TouchableOpacity onPress={() => Linking.openURL(material.url)}>
                                            <List.Item
                                                contentStyle={{flex: 1}}
                                                title={
                                                    <View style={{
                                                        flexDirection: "row",
                                                        justifyContent: "space-between",
                                                        width: "90%",
                                                    }}>
                                                        <Text variant={"titleMedium"}
                                                              style={{color: theme.colors.foreground}}
                                                        >
                                                            {material.amount}
                                                        </Text>
                                                        <View
                                                            style={{
                                                                flexDirection: "row",
                                                                alignItems: "center",
                                                                gap: 6, // optional (RN 0.71+)
                                                            }}
                                                        >
                                                            <Text
                                                                variant="titleMedium"
                                                                style={{
                                                                    color: theme.colors.primary,
                                                                    textDecorationLine: "underline",
                                                                }}
                                                            >
                                                                {material.item}
                                                            </Text>

                                                            <Icon
                                                                size={18}
                                                                source={"cart-variant"} //card-search, shopping-search,shopping-search-outline, tag-search, tag-search-outline, arrow-top-right, cart-arrow-right, tag-arrow-right, cart, cart-outline
                                                                color={theme.colors.primary}
                                                            />
                                                        </View>
                                                    </View>
                                                }
                                            />
                                        </TouchableOpacity>
                                    ) : (
                                        <List.Item
                                            contentStyle={{flex: 1}}
                                            title={
                                                <View style={{
                                                    flexDirection: "row",
                                                    justifyContent: "space-between",
                                                    width: "90%"
                                                }}>
                                                    <Text
                                                        variant={"titleMedium"}
                                                        style={{color: theme.colors.foreground}}>
                                                        {material.amount}
                                                    </Text>
                                                    <Text
                                                        variant={"titleMedium"}
                                                        style={{color: theme.colors.foreground}}>
                                                        {material.item}
                                                    </Text>
                                                </View>
                                            }
                                        />

                                    )}
                                </View>
                            );
                        })}
                    </List.Accordion>
                </View>
            </ScrollView>

            {/* Control Bar */}
            <ThemedVideoMenu
                isPlaying={playing}
                onTogglePlay={onTogglePlay}
                onSeekBy={onSeekBy}
                onRestart={onRestart}
                tutorialId={tutorialId}
                style={styles.controlBar}
            />

            {/* Chapters Drawer */}
            {chaptersVisible && (
                <>
                    <TouchableOpacity
                        activeOpacity={1}
                        onPress={handleShowChapters}
                        style={styles.overlay}

                    />
                    <Animated.View style={[styles.drawer, {
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: screenHeight * 0.4,
                        backgroundColor: theme.colors.background,
                        transform: [{translateY: slideAnim}]
                    }]}>
                        <View style={[styles.dragHandle, {
                            backgroundColor: theme.colors.primaryForeground,
                            alignSelf: "center",
                        }]}/>
                        <Text
                            variant="titleMedium"
                            style={{marginBottom: 12, textAlign: "center", color: theme.colors.foreground}}
                        >
                            Chapters
                        </Text>
                        <FlatList
                            data={videoChapters}
                            keyExtractor={(item, index) => String(index)}
                            style={{
                                borderRadius: 10, marginBottom: 50
                            }}
                            renderItem={({item, index}) => (
                                <TouchableOpacity
                                    style={{
                                        height: 65,
                                        paddingVertical: 14,
                                        borderBottomWidth: 1,
                                        borderBottomColor: theme.colors.foreground,
                                        backgroundColor: theme.colors.backgroundMuted,
                                    }}
                                    onPress={async () => {
                                        if (!playerRef.current) return;
                                        const allowed = await checkDailyLimit();
                                        if (!allowed) return handleBlocked();

                                        await playerRef.current.seekTo(parseTimeString(item.startTime), true);
                                        setPlaying(true);
                                        handleShowChapters();
                                    }}
                                >
                                    <View style={{
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                        paddingHorizontal: 10
                                    }}>
                                        <Text
                                            style={{
                                                width: 80, // reserve space
                                                color: theme.colors.foreground
                                            }}
                                        >
                                            {`${index + 1}.   ${formatTime(parseTimeString(item.startTime))}`}
                                        </Text>
                                        <Text
                                            style={{
                                                flex: 1,
                                                textAlign: "right",
                                                color: theme.colors.foreground
                                            }}
                                            numberOfLines={2} // optional: prevent crazy long overflow
                                            ellipsizeMode="tail"
                                        >
                                            {item.chapterTitle}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            )}
                        />
                    </Animated.View>
                </>
            )}

            <PremiumDialog visible={dialogVisible} setVisible={setDialogVisible}
                           extraMessage={"Jouw dagelijkse limiet werdt bereikt."}/>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    controlBar: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 60,
    },
    overlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.4)",
    },
    drawer: {
        padding: 20,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        elevation: 8,
        shadowColor: "#000",
        shadowOffset: {width: 0, height: -2},
        shadowOpacity: 0.2,
        shadowRadius: 6,
    },
    dragHandle: {
        width: 40,
        height: 4,
        borderRadius: 5,
        marginBottom: 16,
    },
    textContainer: {
        paddingHorizontal: 16,
        paddingBottom: 20,
    },
    title: {
        fontWeight: "bold",
        fontSize: 24,
        marginBottom: 10,
        color: "#333",
    },
    description: {
        fontSize: 16,
        color: "#777",
        marginBottom: 10,
    },
    divider: {
        marginVertical: 16,
    }
});