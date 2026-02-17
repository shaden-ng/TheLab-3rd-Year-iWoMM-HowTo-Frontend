import React, {useState, useCallback, useRef} from "react";
import {Button, View, Alert} from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import {useLocalSearchParams} from "expo-router";
import ThemedView from "../../components/ThemedView";

export default function Tutorial() {
    const {videoId} = useLocalSearchParams<{videoId: string}>();
    const [playing, setPlaying] = useState(false);
    const onStateChange = useCallback((state: string) => {
        if (state === "ended") {
            setPlaying(false);
            Alert.alert("video has finished playing!")
        }
    }, []);

    const togglePlaying = useCallback(() => {
        setPlaying((prev) => !prev);
    }, []);

    console.log("videoId =", videoId)

    return (
        <ThemedView>
        <View>
            <YoutubePlayer
                height={300}
                play
                videoId={String(videoId)}
                onChangeState={onStateChange}
            />
            <Button title={playing ? "pause" : "play"} onPress={togglePlaying} />
        </View>
        </ThemedView>
    );
}
