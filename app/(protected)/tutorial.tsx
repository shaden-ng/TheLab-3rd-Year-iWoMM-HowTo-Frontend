import React, {useState, useCallback, useRef} from "react";
import {Button, View, Alert} from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import {useLocalSearchParams} from "expo-router";
import ThemedView from "../../components/ThemedView";
import ThemedVideoMenu from "../../components/video/ThemedVideoMenu";

export default function Tutorial() {
    const {videoId} = useLocalSearchParams<{videoId: string}>();
    const [playing, setPlaying] = useState(false);
    const onStateChange = useCallback((state: string) => {
        if (state === "ended") {
            setPlaying(false);
            Alert.alert("video has finished playing!")
        }
    }, []);


    const playerRef = useRef<any>(null);

    const togglePlaying = useCallback(async () => {
        const next = !playing;
        setPlaying(next);

        // fallback: try to force it via the iframe API too
        try {
            if (next) await playerRef.current?.playVideo?.();
            else await playerRef.current?.pauseVideo?.();
        } catch (e) {
            console.log("play/pause failed", e);
        }
    }, [playing]);

    const seekBy= useCallback(async(seconds:number) => {
        if (!playerRef.current) return;

        const currentTime = await playerRef.current.getCurrentTime();
        const target = Math.max(0, currentTime + seconds);
        await playerRef.current.seekTo(target, true);
    }, []);

    const restart = useCallback(async () => {
        if (!playerRef.current) return;
        await playerRef.current.seekTo(0, true);
        setPlaying(true);
    }, []);

    return (
        <ThemedView>
        <View>
            <YoutubePlayer
                ref={playerRef}
                height={300}
                play={playing}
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
            <ThemedVideoMenu isPlaying={playing} onTogglePlay={togglePlaying} onSeekBy={seekBy} onRestart={restart}/>
        </View>
        </ThemedView>
    );
}
