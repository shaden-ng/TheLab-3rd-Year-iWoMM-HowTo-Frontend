import {useState, useCallback, useRef, Suspense} from "react";
import {View, Alert, ActivityIndicator, TouchableOpacity, FlatList, Animated, Dimensions} from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import {useLocalSearchParams} from "expo-router";
import ThemedView from "../../components/ThemedView";
import ThemedVideoMenu from "../../components/video/ThemedVideoMenu";
import {Banner, Button, IconButton, Text, useTheme} from "react-native-paper";
import {useVoicePlayerControls} from "../../hooks/useVoicePlayerControls";
import {useWatchVideo} from "../../hooks/usePlayback";
import PremiumDialog from "../../components/PremiumDialog";
import {useGetVideoChapters} from "../../hooks/useTutorial";
import {formatTime, parseTimeString} from "../../models/tutorial";
import {CustomTheme} from "../../constants/Colors";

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
    const {videoId} = useLocalSearchParams<{ videoId: string }>();
    const {tutorialId} = useLocalSearchParams<{ tutorialId: string }>();
    const theme = useTheme<CustomTheme>();
    const [playing, setPlaying] = useState(false);
    const {playback} = useWatchVideo();
    const [dialogVisible, setDialogVisible] = useState(false);
    const [blocked, setBlocked] = useState(false);
    const {videoChapters} = useGetVideoChapters(tutorialId);
    const [chaptersVisible, setChaptersVisible] = useState(false);
    const screenHeight = Dimensions.get("window").height;
    const slideAnim = useRef(new Animated.Value(screenHeight)).current;

    const onStateChange = useCallback((state: string) => {
        if (state === "ended") {
            setPlaying(false);
            Alert.alert("video has finished playing!")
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
    }, [handleBlocked]);

    const onSeekBy = useCallback(async (seconds: number) => {
        const isBlocked = await checkDailyLimit();
        if (!isBlocked) return handleBlocked();
        if (!playerRef.current) return;

        const currentTime = await playerRef.current.getCurrentTime();
        const target = Math.max(0, currentTime + seconds);
        await playerRef.current.seekTo(target, true);
        setPlaying(true);
    }, [handleBlocked]);


    const onRestart = useCallback(async () => {
        const isBlocked = await checkDailyLimit();
        if (!isBlocked) return handleBlocked();

        if (!playerRef.current) return;
        await playerRef.current.seekTo(0, true);
        setPlaying(true);
    }, [handleBlocked]);

    const voice = useVoicePlayerControls({
        play: onTogglePlay,
        pause: () => setPlaying(false),
        toggle: onTogglePlay,
        restart: onRestart,
        seekBy: onSeekBy,

    });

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
            {/*<View>*/}
            {/*    <Text>{vide}</Text> TODO show title*/}
            <YoutubePlayer
                ref={playerRef}
                height={300}
                play={playing && !blocked}
                videoId={String(videoId)}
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
                             onRestart={onRestart}/>
            {videoChapters && videoChapters.length > 0 && (
                <Button onPress={handleShowChapters} style={{marginTop: 12}}>
                    Toon Chapters
                </Button>
            )}

            <IconButton
                icon={voice.listening ? "microphone" : "microphone-outline"}
                onPress={async () => {
                    if (!voice.listening) {
                        setPlaying(false);
                        await new Promise(r => setTimeout(r, 200));
                    }
                    await voice.toggle();
                }}
            />
            {/*</View>*/}
            {/* Bottom Sheet */}
            {chaptersVisible && (
                <>
                    {/* Backdrop */}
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

                    {/* Sheet */}
                    <Animated.View
                        style={{
                            position: "absolute",
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: screenHeight * 0.5,
                            backgroundColor: theme.colors.background,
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
                            transform: [{translateY: slideAnim}],
                        }}
                    >
                        {/* Drag Handle */}
                        <View
                            style={{
                                alignSelf: "center",
                                width: 40,
                                height: 5,
                                borderRadius: 3,
                                backgroundColor: theme.colors.primaryForeground,
                                marginBottom: 16,
                            }}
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
                            style={{borderRadius: 10}}
                            renderItem={({item}) => (
                                <TouchableOpacity
                                    style={{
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
                                            item.startTime,
                                            true
                                        );
                                        setPlaying(true);
                                        handleShowChapters();
                                    }}
                                >
                                    <View style={{flex: 1, flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 10}}>
                                        <Text variant={"bodySmall"} style={{color: theme.colors.foreground}}>
                                            {`${formatTime(parseTimeString(item.startTime))}`}
                                        </Text>

                                        <Text variant={"bodySmall"} style={{color: theme.colors.foreground}}>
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

