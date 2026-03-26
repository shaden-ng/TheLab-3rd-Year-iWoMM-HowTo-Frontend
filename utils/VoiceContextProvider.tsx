import {ReactNode, useCallback, useRef} from "react";
import { Handlers, useVoicePlayerControls } from "../hooks/useVoicePlayerControls";
import { VoiceContext } from "./voiceContext";

type VoiceContextProviderProps = {
    children: ReactNode;
};

export function VoiceContextProvider({ children }: VoiceContextProviderProps) {
    const handlersRef = useRef<Partial<Handlers>>({});

    const registerHandlers = useCallback((handlers: Partial<Handlers>) => {
        handlersRef.current = handlers;
    }, []);

    const voiceControls = useVoicePlayerControls({
        play: () => handlersRef.current.play?.(),
        pause: () => handlersRef.current.pause?.(),
        toggle: () => handlersRef.current.toggle?.(),
        restart: () => handlersRef.current.restart?.(),
        seekBy: (s) => handlersRef.current.seekBy?.(s),
        goToChapter: (chapterIndex) => handlersRef.current.goToChapter?.(chapterIndex),
        select: (i) => handlersRef.current.select?.(i),
        navigate: (r) => handlersRef.current.navigate?.(r),
        back: () => handlersRef.current.back?.()});

    return (
        <VoiceContext.Provider value={{
            registerHandlers,
            ...voiceControls,
        }}>
            {children}
        </VoiceContext.Provider>
    );
}