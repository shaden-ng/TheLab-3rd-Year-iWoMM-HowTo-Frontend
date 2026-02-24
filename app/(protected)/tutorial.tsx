import {useState, useCallback, useRef, Suspense, useEffect} from "react";
import {View, Alert, ActivityIndicator} from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import {useLocalSearchParams} from "expo-router";
import ThemedView from "../../components/ThemedView";
import ThemedVideoMenu from "../../components/video/ThemedVideoMenu";
import {useWatchVideo} from "../../hooks/usePlayback";
import {Text, Dialog, Button, Divider, useTheme, IconButton} from "react-native-paper";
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
    const [playing, setPlaying] = useState(false);
    const {playback} = useWatchVideo(tutorialId);
    const [dialogVisible, setDialogVisible] = useState(false);
    const [blocked, setBlocked] = useState(false);
    const theme = useTheme<CustomTheme>();

    const onStateChange = useCallback((state: string) => {
        if (state === "ended") {
            setPlaying(false);
            Alert.alert("video has finished playing!")
        }
    }, []);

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

    const playerRef = useRef<any>(null);

    const togglePlaying = useCallback(async () => {
        const isBlocked = await checkDailyLimit();
        if (!isBlocked) return handleBlocked();

        setPlaying(prev => !prev); // toggle safely
        // // fallback: try to force it via the iframe API
        // try {
        //     if (next) await playerRef.current?.playVideo?.();
        //     else await playerRef.current?.pauseVideo?.();
        // } catch (e) {
        //     console.log("play/pause failed", e);
        // }
    }, [handleBlocked]);

    const seekBy = useCallback(async (seconds: number) => {
        const isBlocked = await checkDailyLimit();
        if (!isBlocked) return handleBlocked();
        if (!playerRef.current) return;

        const currentTime = await playerRef.current.getCurrentTime();
        const target = Math.max(0, currentTime + seconds);
        await playerRef.current.seekTo(target, true);
    }, [handleBlocked]);

    const restart = useCallback(async () => {
        const isBlocked = await checkDailyLimit();
        if (!isBlocked) return handleBlocked();

        if (!playerRef.current) return;
        await playerRef.current.seekTo(0, true);
        setPlaying(true);
    }, [handleBlocked]);

    return (
        <ThemedView>
            <View>
                <YoutubePlayer
                    ref={playerRef}
                    height={300}
                    play={playing && !blocked}
                    videoId={String(videoId)}
                    onChangeState={onStateChange}
                    initialPlayerParams={{
                        playsInline: true, // important on iOS
                    }}
                    webViewProps={{
                        allowsInlineMediaPlayback: true,
                        mediaPlaybackRequiresUserAction: false,
                    }}
                />
                <ThemedVideoMenu isPlaying={playing} onTogglePlay={togglePlaying} onSeekBy={seekBy}
                                 onRestart={restart}/>
            </View>
            <Dialog visible={dialogVisible} style={{
                borderWidth: 3,
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.card,
                borderRadius: 0
            }}>
                <IconButton
                    iconColor={theme.colors.primary}
                    icon="close-box-outline"
                    size={25}
                    onPress={() => setDialogVisible(false)}
                    style={{
                        position: "absolute",
                        right: -12,
                        top: -30,
                    }}
                />
                <Dialog.Title>
                    <Text variant={"headlineLarge"}
                          style={{textAlign: "center", color: theme.colors.foregroundSecondary}}>HowTo Premium</Text>
                </Dialog.Title>
                <Divider bold style={{borderWidth: 1, borderColor: theme.colors.border}}/>
                <Dialog.Content style={{marginTop: 40, paddingHorizontal: 40}}>
                    <Text variant="titleMedium" style={{color: theme.colors.black}}>Jouw dagelijkse limiet werdt
                        bereikt.</Text>
                    <Text variant="titleMedium" style={{color: theme.colors.black}}>Upgrade naar Premium om oneindig
                        videos te bekijken</Text>
                </Dialog.Content>
                <Dialog.Actions style={{justifyContent: "center"}}>
                    <Button mode={"contained"} onPress={() => setDialogVisible(false)}
                            style={{backgroundColor: theme.colors.primary, padding: 5}}>
                        <Text variant={"bodyLarge"} style={{color: theme.colors.primaryForeground}}>
                            Upgrade naar Premium
                        </Text>
                    </Button>
                </Dialog.Actions>
            </Dialog>
        </ThemedView>
    );
}
