import {useRef, useState} from "react";
import {parsePlayerCommand} from "../utils/voiceCommands";
import {
    ExpoSpeechRecognitionModule,
    useSpeechRecognitionEvent,
} from "expo-speech-recognition";
import {useWakeWord} from "./useWakeWordService";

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


    useSpeechRecognitionEvent("error", (event) => {
        console.log("VOICE ERROR:", event.error, event.message);
        setListening(false);
    });

    const restartingRef = useRef(false);

    useSpeechRecognitionEvent("end", () => {
        if (!listening || restartingRef.current) return;

        restartingRef.current = true;

        console.log("onSpeechEnd");
        setListening(false);

        // setTimeout(() => {
        //     try {
        //         ExpoSpeechRecognitionModule.start({
        //             lang: "nl-BE",
        //             interimResults: true,
        //             continuous: true,
        //             iosVoiceProcessingEnabled: true,
        //         });
        //     } catch (e) {
        //         console.log("Restart failed", e);
        //     } finally {
        //         restartingRef.current = false;
        //     }
        // }, 400); // 300–500ms is the sweet spot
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
                iosVoiceProcessingEnabled: true,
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
        // if (listening) await stop();
        // else await start();
        // setListening(true);
        if (listening) {
            await stop();
        } else {
            await start();
        }
    };

    // useWakeWord(() => {
    //     console.log("wake word detected, starting mic");
    //
    //     if (!listening) {
    //         start()
    //     }
    // });
    const listeningRef = useRef(listening);
    listeningRef.current = listening;

    useWakeWord(() => {
        if (!listeningRef.current) {
            start();
        }
    });

    return {listening, start, stop, toggle};
}
