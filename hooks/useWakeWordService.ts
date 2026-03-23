import {useEffect} from "react";
import {detectWakeWord} from "../services/wakeWordService";

export function useWakeWord(onWakeWord: any) {
    useEffect(() => {
        const interval = setInterval(async ()  => {
            try {
                const data = await detectWakeWord();

                if (data.detected) {
                    console.log("wake word detected !!!!!")
                    onWakeWord();
                }
            } catch (e) {
                console.log("Wake word error: ", e)
            }
        }, 2000);

        return () => clearInterval(interval)
    }, [onWakeWord]);
}