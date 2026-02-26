import {useEffect, useRef, useState} from "react";
import Voice from "@react-native-voice/voice";
import {parsePlayerCommand} from "../services/voiceCommands";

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
        Voice.onSpeechResults = (e) => {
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
        };

        Voice.onSpeechError = (e) => {
            console.log("VOICE ERROR:", e);
            setListening(false);
        };

        Voice.onSpeechEnd = () => {
            setListening(false);
        }

        return () => {
            Voice.destroy().then(Voice.removeAllListeners);
        };
    }, [handlers]);

    const start = async () => {
        setListening(true);
        await Voice.start("nl-BE");
    };

    const stop = async () => {
        setListening(false);
        await Voice.stop();
    };

    const toggle = async () => {
        if (listening) await stop();
        else await start();
    };

    return {listening, start, stop, toggle};
}