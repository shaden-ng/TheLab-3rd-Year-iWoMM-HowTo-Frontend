import {useState, useCallback, useRef, Suspense} from "react";
import {View, Alert, ActivityIndicator, TouchableOpacity, FlatList} from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import {useLocalSearchParams} from "expo-router";
import ThemedView from "../../components/ThemedView";
import ThemedVideoMenu from "../../components/video/ThemedVideoMenu";
import {IconButton,Text} from "react-native-paper";
import {useVoicePlayerControls} from "../../hooks/useVoicePlayerControls";
import {useWatchVideo} from "../../hooks/usePlayback";
import PremiumDialog from "../../components/PremiumDialog";
import {useGetVideoChapters} from "../../hooks/useTutorial";
import {formatTime, parseTimeString} from "../../models/tutorial";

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
    const {playback} = useWatchVideo();
    const [dialogVisible, setdialogVisible] = useState(false);
    const [blocked, setBlocked] = useState(false);
    const {videoChapters} = useGetVideoChapters(tutorialId);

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
        setdialogVisible(true);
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
                    <View style={{maxHeight: 200, marginVertical: 8}}>
                        <FlatList
                            data={videoChapters}
                            keyExtractor={(item, index) => String(index)}
                            nestedScrollEnabled
                            renderItem={({item}) => (
                                <TouchableOpacity
                                    style={{
                                        paddingVertical: 10,
                                        paddingHorizontal: 16,
                                        borderBottomWidth: 1,
                                        borderColor: "#eee",
                                    }}
                                    onPress={async () => {
                                        if (!playerRef.current) return;
                                        const isBlocked = await checkDailyLimit();
                                        if (!isBlocked) return handleBlocked();
                                        await playerRef.current.seekTo(item.startTime, true);
                                        setPlaying(true);
                                    }}
                                >
                                    <Text style={{ fontSize: 16 }}>{`${formatTime(parseTimeString(item.startTime))} - ${item.chapterTitle}`}</Text>
                                </TouchableOpacity>
                            )}
                        />
                    </View>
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
            </View>
            <PremiumDialog visible={dialogVisible} setVisible={setdialogVisible}
                           extraMessage={"Jouw dagelijkse limiet werdt bereikt."}/>
        </ThemedView>
    );
}

