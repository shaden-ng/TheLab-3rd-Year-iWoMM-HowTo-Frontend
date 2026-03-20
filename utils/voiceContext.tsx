import { createContext, useContext } from "react";
import type { Handlers } from "../hooks/useVoicePlayerControls";

type VoiceContextType = {
    registerHandlers: (handlers: Partial<Handlers>) => void;
    start: () => Promise<void>;
    stop: () => Promise<void>;
    toggle: () => Promise<void>;
    listening: boolean;
};

export const VoiceContext = createContext<VoiceContextType>({
    registerHandlers: () => {},
    start: async () => {},
    stop: async () => {},
    toggle: async () => {},
    listening: false,
});

export const useVoice = () => useContext(VoiceContext);