import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { detectWakeWord } from "../services/wakeWordService";

export function useWakeWord(onWakeWord: () => void) {
    const query = useQuery({
        queryKey: ["wakeWord"],
        queryFn: detectWakeWord,
        refetchInterval: 2000,
        retry: false,
        refetchOnWindowFocus: false,
    });


    useEffect(() => {
        if (query.data?.detected) {
            console.log("wake word detected !!!!!");
            onWakeWord();
        }
    }, [query.data, onWakeWord]);

    useEffect(() => {
        if (query.error && (query.error as any)?.response?.status !== 401) {
            console.log("Wake word error:", query.error);
        }
    }, [query.error]);

    return query;
}