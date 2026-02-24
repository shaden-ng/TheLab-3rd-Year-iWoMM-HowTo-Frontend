import {watchVideo} from "../services/playbackService";
import {useMutation} from "@tanstack/react-query";

export function useWatchVideo(tutorialId: string) {
    const {mutateAsync, isPending, error} = useMutation({
        mutationFn: (tutorialId: string) => watchVideo(tutorialId),
    })

    return {
        playback: mutateAsync,
        isLoading: isPending,
        error: error,
    };
}
