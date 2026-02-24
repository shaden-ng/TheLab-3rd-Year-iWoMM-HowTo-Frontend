import {useState, useCallback, useRef, Suspense} from "react";
import {View, Alert, ActivityIndicator} from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import {useLocalSearchParams} from "expo-router";
import ThemedView from "../../components/ThemedView";
import ThemedVideoMenu from "../../components/video/ThemedVideoMenu";
import {useWatchVideo} from "../../hooks/usePlayback";
import {Text, Dialog, Button, Divider, useTheme, IconButton} from "react-native-paper";
import {CustomTheme} from "../../constants/Colors";
import PremiumDialog from "../../components/PremiumDialog";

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
    const theme = useTheme<CustomTheme>();
    const {videoId} = useLocalSearchParams<{ videoId: string }>();
    const {tutorialId} = useLocalSearchParams<{ tutorialId: string }>();
    const [playing, setPlaying] = useState(false);
    const {playback} = useWatchVideo();
    const [dialogVisible, setdialogVisible] = useState(false);
    const [blocked, setBlocked] = useState(false);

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
        setdialogVisible(true);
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
            <PremiumDialog visible={dialogVisible} setVisible={setdialogVisible}
                           extraMessage={"Jouw dagelijkse limiet werdt bereikt."}/>
        </ThemedView>
    );
}
