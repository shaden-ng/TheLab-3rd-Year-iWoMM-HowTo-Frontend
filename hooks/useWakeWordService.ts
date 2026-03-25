import {useEffect, useRef} from "react";
import {detectWakeWord, resumeListening} from "../services/wakeWordService";

//todo
// Wake word polling issues:
// - Reduce polling frequency
// - Handle 401 errors
// - Add cooldown
// - continuous listening for mic after triggering it on?
export function useWakeWord(onWakeWord: () => void) {
    const onWakeWordRef = useRef(onWakeWord);
    onWakeWordRef.current = onWakeWord;

    useEffect(() => {
        const interval = setInterval(async () => {
            try {
                const data = await detectWakeWord();
                if (data.detected) {
                    console.log("wake word detected !!!!!");
                    onWakeWordRef.current(); // stable ref, no re-renders
                }
            } catch (e: any) {
                if (e.response?.status === 401) return;
                console.log("Wake word error:", e);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, []); // ← empty deps, interval never resets
}
