import {useState, useCallback, useRef, Suspense, useEffect} from "react";
import {View, ActivityIndicator, TouchableOpacity, FlatList, Animated, Dimensions, StyleSheet} from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import {useLocalSearchParams} from "expo-router";
import ThemedView from "../../components/glass/ThemedView";
import ThemedVideoMenu from "../../components/video/ThemedVideoMenu";
import {Button, Text, useTheme, Divider} from "react-native-paper";
import {useWatchVideo} from "../../hooks/usePlayback";
import {useGetVideoChapters, useGetTutorial} from "../../hooks/useTutorial";
import {formatTime, parseTimeString} from "../../models/tutorial";
import {CustomTheme} from "../../constants/Colors";
import PremiumDialog from "../../components/premium/PremiumDialog";
import EngagementBar from "../../components/video/EngagementBar";
import {extractYoutubeId} from "../../utils/youtube"
import { useVoice } from "../../utils/voiceContext";

export default function Tutorial() {
    return (
        <ThemedView>
            <Suspense fallback={<ActivityIndicator size="large"/>}>
                <TutorialContent/>
            </Suspense>
        </ThemedView>
    )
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
    const height = (width / 16) * 9; // maintain 16:9 aspect ratio
    const { registerHandlers } = useVoice();

    const onStateChange = useCallback(async (state: string) => {
        if (state === "ended") {
            setPlaying(false);
            // Alert.alert("video has finished playing!")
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
        <ThemedView>
            {/*TODO SHOW CUSTOM UPLOADED VIDEOS*/}
            <YoutubePlayer
                ref={playerRef}
                height={height}
                play={playing && !blocked}
                videoId={extractYoutubeId(tutorial.videoUrl)}
                onChangeState={onStateChange}
                initialPlayerParams={{
                    playsInline: true,
                }}
                webViewProps={{
                    allowsInlineMediaPlayback: true,
                    mediaPlaybackRequiresUserAction: false,
                }}
            />
            <ThemedVideoMenu isPlaying={playing} onTogglePlay={onTogglePlay} onSeekBy={onSeekBy}
                             onRestart={onRestart} tutorialId={tutorialId} style={styles.controlBar}/>
            <Text variant={"headlineSmall"} style={styles.title}> {tutorial.title}</Text>
            <Divider style={styles.divider}/>
            <EngagementBar tutorialId={tutorialId}/>
            <Text variant={"titleSmall"} style={styles.title}> {tutorial.theme}</Text>

            <Text variant={"titleSmall"} style={styles.title}> {tutorial.description}</Text>

            {videoChapters && videoChapters.length > 0 && (
                <Button onPress={handleShowChapters} style={{marginTop: 12}}>
                    Toon Chapters
                </Button>
            )}

            {/*<IconButton*/}
            {/*    icon={voice.listening ? "microphone" : "microphone-outline"}*/}
            {/*    onPress={async () => {*/}
            {/*        if (!voice.listening) {*/}
            {/*            setPlaying(false);*/}
            {/*            await new Promise(r => setTimeout(r, 200));*/}
            {/*        }*/}
            {/*        await voice.toggle();*/}
            {/*    }}*/}
            {/*/>*/}
            {chaptersVisible && (
                <>
                    <TouchableOpacity
                        activeOpacity={1}
                        onPress={handleShowChapters}
                        style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundColor: "rgba(0,0,0,0.4)",
                        }}
                    />

                    <Animated.View
                        style={[styles.drawer, {
                            position: "absolute",
                            height: screenHeight * 0.4,
                            backgroundColor: theme.colors.background,
                            transform: [{translateY: slideAnim}]
                        }]}
                    >
                        {/* Drag Handle */}
                        <View
                            style={[styles.dragHandle, {
                                backgroundColor: theme.colors.primaryForeground,
                                alignSelf: "center",
                            }]}
                        />
                        <Text
                            variant="titleMedium"
                            style={{marginBottom: 12, textAlign: "center", color: theme.colors.foreground}}
                        >
                            Chapters
                        </Text>
                        <FlatList
                            data={videoChapters}
                            keyExtractor={(item, index) => String(index)}
                            style={{borderRadius: 10, marginBottom: 50}}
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

                                        await playerRef.current.seekTo(
                                            parseTimeString(item.startTime),
                                            true
                                        );
                                        setPlaying(true);
                                        handleShowChapters();
                                    }}
                                >
                                    <View style={{
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                        paddingHorizontal: 10
                                    }}>
                                        {/* Time (fixed width) */}
                                        <Text
                                            style={{
                                                width: 80, // reserve space
                                                color: theme.colors.foreground
                                            }}
                                        >
                                            {`${index + 1}.   ${formatTime(parseTimeString(item.startTime))}`}
                                        </Text>

                                        {/* Title (flexible) */}
                                        <Text
                                            style={{
                                                textAlign: "right",
                                                flex: 1,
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
    drawer: {
        bottom: 0,
        left: 0,
        right: 0,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: 24,
        elevation: 8,
        shadowColor: "#000",
        shadowOffset: {width: 0, height: -2},
        shadowOpacity: 0.2,
        shadowRadius: 6,
    },
    dragHandle: {
        width: 40,
        height: 3,
        borderRadius: 3,
        marginBottom: 16
    },
    title:{
        fontWeight: "bold",
        marginVertical: 8,
    },
    controlBar: {
        marginVertical: 16,
    },
    divider: {
        padding: 1,
    }
})