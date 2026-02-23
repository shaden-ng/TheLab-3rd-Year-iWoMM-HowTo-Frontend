import {useEffect, useRef, useState} from "react";
import Voice from "@react-native-voice/voice";
import {parsePlayerCommand} from "../services/voiceCommands";
import { Audio } from "expo-av";
import AudioSession from "react-native-audio-session";

type Handlers= {
    play: () => void;
    pause: () => void;
    toggle: () => void;
    restart: () => void;
    seekBy: (seconds: number) => void;
};

export function useVoicePlayerControls(handlers: Handlers){
    const [listening, setListening] = useState(false);
    const lastCommandAt = useRef(0);

    useEffect(() => {
        Voice.onSpeechStart = () => console.log("🎙️ onSpeechStart");
        Voice.onSpeechPartialResults = (e) => console.log("… partial:", e.value);
        Voice.onSpeechResults = async(e) => {
            console.log("results:", e.value);

            const text = e.value?.[0];
            if (!text) return;

            // Debounce to prevent multiple triggers from one utterance
            const now = Date.now();
            if (now - lastCommandAt.current < 700) return;
            lastCommandAt.current = now;

            const cmd = parsePlayerCommand(text);

            if (cmd.type === "PLAY") handlers.play();
            else if (cmd.type === "PAUSE") handlers.pause();
            else if (cmd.type === "TOGGLE") handlers.toggle();
            else if (cmd.type === "RESTART") handlers.restart();
            else if (cmd.type === "SEEK") handlers.seekBy(cmd.seconds);

            await stop(); //stop na command
        };

        Voice.onSpeechError = (e) => {
            console.log("VOICE ERROR:", e);
            setListening(false);
        };

        Voice.onSpeechEnd = () => {
            console.log("onSpeechEnd");
            setListening(false);
        }

        return () => {
            Voice.destroy().then(Voice.removeAllListeners);
        };
    }, [handlers]);

    const start = async () => {
        try {
            const perm = await Audio.requestPermissionsAsync();
            console.log("mic permission:", perm.status);

            if (perm.status !== "granted") return;

            setListening(true);

            try {
                await AudioSession.setCategory("PlayAndRecord");
                console.log("AudioSession PlayAndRecord set");
            } catch (e) {
                console.log("AudioSession.setCategory failed", e);
            }

            // await Audio.setAudioModeAsync({
            //     allowsRecordingIOS: true,
            //     playsInSilentModeIOS: true,
            // });

            console.log("calling Voice.start");
            await Voice.start("nl-BE");
            console.log("Voice.start OK");
        } catch (e) {
            console.log("Voice.start failed", e);
            setListening(false);
        }
    };

    const stop = async () => {
        try {
            await Voice.stop();
        } finally {
            setListening(false);
        }
    };

    const toggle = async () => {
        if (listening) await stop();
        else await start();
    };

    return {listening, start, stop, toggle};
}