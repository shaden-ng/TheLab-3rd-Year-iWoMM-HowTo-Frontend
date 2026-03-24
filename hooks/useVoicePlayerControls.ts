import {useRef, useState} from "react";
import {parsePlayerCommand} from "../utils/voiceCommands";
import {
    ExpoSpeechRecognitionModule,
    useSpeechRecognitionEvent,
} from "expo-speech-recognition";
import {useWakeWord} from "./useWakeWordService";
import { resumeListening } from "../services/wakeWordService";

export type Handlers = {
    play: () => void;
    pause: () => void;
    toggle: () => void;
    restart: () => void;
    seekBy: (seconds: number) => void;
    goToChapter: (chapter: number) => void;
};

export function useVoicePlayerControls(handlers: Handlers) {
    const [listening, setListening] = useState(false);
    const lastCommandAt = useRef(0);
    const handlersRef = useRef(handlers);
    handlersRef.current = handlers;

    useSpeechRecognitionEvent("result", (event) => {
        const text = event.results[0]?.transcript;
        const isFinal = event.isFinal;
        if (!text || !isFinal) return;

        console.log("results:", text);

        const now = Date.now();
        if (now - lastCommandAt.current < 700) return;
        lastCommandAt.current = now;

        const cmd = parsePlayerCommand(text);

        switch (cmd.type) {
            case "PLAY":
                handlersRef.current.play();
                break;
            case "PAUSE":
                handlersRef.current.pause();
                break;
            case "TOGGLE":
                handlersRef.current.toggle();
                break;
            case "RESTART":
                handlersRef.current.restart();
                break;
            case "SEEK":
                handlersRef.current.seekBy(cmd.seconds);
                break;
            case "GOTO_CHAPTER":
                handlersRef.current.goToChapter?.(cmd.chapterIndex);
                break;
            case "NONE":
            default:
                break;
        }
    });


    useSpeechRecognitionEvent("error", async (event) => {
        console.log("VOICE ERROR:", event.error, event.message);
        setListening(false);
        await resumeListening();
    });

    const restartingRef = useRef(false);

    useSpeechRecognitionEvent("end", async () => {
        console.log("🎤 Speech ended");

        if (restartingRef.current) return;
        restartingRef.current = true;

        try {
            setListening(false);

            // tell backend to resume wake word listening
            await resumeListening();

        } catch (e) {
            console.log("Resume failed", e);
        } finally {
            restartingRef.current = false;
        }
    });

    setTimeout(() => {
        if (listeningRef.current) {
            console.log("Timeout → stopping STT");
            stop();
        }
    }, 4000);

    const start = async () => {
        try {
            const result = await ExpoSpeechRecognitionModule.getPermissionsAsync();

            if (!result.granted) {
                console.warn("Mic permission not granted");
                return;
            }

            console.log("Starting STT");

            setListening(true);

            ExpoSpeechRecognitionModule.start({
                lang: "nl-BE",
                interimResults: false,
                continuous: false,
                iosVoiceProcessingEnabled: true,
            });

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
        // if (listening) await stop();
        // else await start();
        // setListening(true);
        if (listening) {
            await stop();
        } else {
            await start();
        }
    };

    const listeningRef = useRef(listening);
    listeningRef.current = listening;

    useWakeWord(async () => {
        console.log("wake word detected");

        if (listeningRef.current) return;

        try {
            // small delay to let backend pause properly
            await new Promise((r) => setTimeout(r, 500));

            await start();
        } catch (e) {
            console.log("Failed to start STT", e);
        }
    });

    return {listening, start, stop, toggle};
}
