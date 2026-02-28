import { useRef, useState } from "react";
import { parsePlayerCommand } from "../services/voiceCommands";
import {
    ExpoSpeechRecognitionModule,
    useSpeechRecognitionEvent,
} from "expo-speech-recognition";

type Handlers = {
    play: () => void;
    pause: () => void;
    toggle: () => void;
    restart: () => void;
    seekBy: (seconds: number) => void;
};

export function useVoicePlayerControls(handlers: Handlers) {
    const [listening, setListening] = useState(false);
    const lastCommandAt = useRef(0);
    const handlersRef = useRef(handlers);
    handlersRef.current = handlers;

    useSpeechRecognitionEvent("start", () => {
        console.log("onSpeechStart");
    });

    useSpeechRecognitionEvent("result", (event) => {
        const text = event.results[0]?.transcript;
        console.log("results:", text);

        if (!text) return;

        const now = Date.now();
        if (now - lastCommandAt.current < 700) return;
        lastCommandAt.current = now;

        const cmd = parsePlayerCommand(text);

        if (cmd.type === "PLAY") handlersRef.current.play();
        else if (cmd.type === "PAUSE") handlersRef.current.pause();
        else if (cmd.type === "TOGGLE") handlersRef.current.toggle();
        else if (cmd.type === "RESTART") handlersRef.current.restart();
        else if (cmd.type === "SEEK") handlersRef.current.seekBy(cmd.seconds);

        ExpoSpeechRecognitionModule.stop();
    });

    useSpeechRecognitionEvent("error", (event) => {
        console.log("VOICE ERROR:", event.error, event.message);
        setListening(false);
    });

    useSpeechRecognitionEvent("end", () => {
        console.log("onSpeechEnd");
        setListening(false);
    });

    const start = async () => {
        try {
            const result = await ExpoSpeechRecognitionModule.getPermissionsAsync();

            if (!result.granted) {
                console.warn("Mic permission not granted");
                return;
            }

            setListening(true);

            console.log("calling ExpoSpeechRecognitionModule.start");
            ExpoSpeechRecognitionModule.start({
                lang: "nl-BE",
                interimResults: true,
                continuous: false,
            });
            console.log("start OK");
        } catch (e) {
            console.log("start failed", e);
            setListening(false);
        }
    };

    const stop = async () => {
        try {
            ExpoSpeechRecognitionModule.stop();
        } finally {
            setListening(false);
        }
    };

    const toggle = async () => {
        if (listening) await stop();
        else await start();
        setListening(true);
    };

    return { listening, start, stop, toggle };
}