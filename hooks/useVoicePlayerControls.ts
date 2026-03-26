import { useRef, useState } from "react";
import { parsePlayerCommand } from "../utils/voiceCommands";
import {
    ExpoSpeechRecognitionModule,
    useSpeechRecognitionEvent,
} from "expo-speech-recognition";
import { useWakeWord } from "./useWakeWordService";
import { pauseListening, resumeListening } from "../services/wakeWordService";
import {useRouter} from "expo-router"

export type Handlers = {
    play?: () => void;
    pause?: () => void;
    toggle?: () => void;
    restart?: () => void;
    seekBy?: (seconds: number) => void;
    goToChapter?: (chapter: number) => void;
    select?: (videoIndex: number) => void;
    navigate?: (route: string) => void;
    back?: () => void;
};

export function useVoicePlayerControls(handlers: Handlers) {
    const [listening, setListening] = useState(false);

    const handlersRef = useRef(handlers);
    handlersRef.current = handlers;

    const listeningRef = useRef(false);
    listeningRef.current = listening;

    const lastCommandAt = useRef(0);
    const wakeCooldownRef = useRef(false);
    const startingRef = useRef(false);
    const stoppingRef = useRef(false);
    const router = useRouter()

    useSpeechRecognitionEvent("result", (event) => {
        const text = event.results[0]?.transcript;
        if (!text || !event.isFinal) return;

        const now = Date.now();
        if (now - lastCommandAt.current < 1200) return;
        lastCommandAt.current = now;

        console.log("results:", text);

        const cmd = parsePlayerCommand(text);

        switch (cmd.type) {
            case "PLAY":
                handlersRef.current.play?.();
                break;
            case "PAUSE":
                handlersRef.current.pause?.();
                break;
            case "TOGGLE":
                handlersRef.current.toggle?.();
                break;
            case "RESTART":
                handlersRef.current.restart?.();
                break;
            case "SEEK":
                handlersRef.current.seekBy?.(cmd.seconds);
                break;
            case "GOTO_CHAPTER":
                handlersRef.current.goToChapter?.(cmd.chapterIndex);
                break;
            case "SELECT":
                handlersRef.current.select?.(cmd.videoIndex);
                break;
            case "NAVIGATE":
                router.push(cmd.route);
                break;
            case "BACK":
                router.back();
                break;
        }
    });

    useSpeechRecognitionEvent("error", (event) => {
        if (
            event.message?.includes("Operation Stopped") ||
            event.error === "no-speech"
        ) {
            return; // ignore expected errors
        }

        console.log("VOICE ERROR:", event.error, event.message);
        setListening(false);
    });

    useSpeechRecognitionEvent("end", async () => {
        setListening(false);

        try {
            await new Promise((r) => setTimeout(r, 300));
            await resumeListening(); // give mic back to python
        } catch {}
    });

    const start = async () => {
        if (listeningRef.current || startingRef.current) return;

        startingRef.current = true;

        try {
            const result =
                await ExpoSpeechRecognitionModule.getPermissionsAsync();
            if (!result.granted) return;

            setListening(true);

            await Promise.resolve(
                ExpoSpeechRecognitionModule.start({
                    lang: "nl-BE",
                    interimResults: false,
                    continuous: false,
                    iosVoiceProcessingEnabled: true,
                })
            ).catch(() => {});
        } catch (e) {
            console.log("start failed", e);
            setListening(false);
        } finally {
            startingRef.current = false;
        }
    };

// stop
    const stop = async () => {
        if (stoppingRef.current || !listeningRef.current) return;

        stoppingRef.current = true;

        try {
            await ExpoSpeechRecognitionModule.stop();
        } catch {}
        finally {
            setListening(false);
            stoppingRef.current = false;
        }
    };

    const toggle = async () => {
        if (listeningRef.current) await stop();
        else await start();
    };

// WAKE WORD
    // WAKE WORD
    useWakeWord(async () => {
        if (wakeCooldownRef.current) return;

        wakeCooldownRef.current = true;

        console.log("wake word detected");

        try {
            await pauseListening();

            await new Promise((r) => setTimeout(r, 300));

            // 🔥 FIX: restart even if already listening
            if (listeningRef.current) {
                await stop();
            }

            await start();
        } catch (e) {
            console.log("Failed to start STT", e);
        }

        setTimeout(() => {
            wakeCooldownRef.current = false;
        }, 2000);
    });

    return { listening, start, stop, toggle };
}