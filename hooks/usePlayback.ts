import {getVideoAmountLeft, watchVideo} from "../services/playbackService";
import {useMutation, useQueryClient, useSuspenseQuery} from "@tanstack/react-query";

export function useWatchVideo() {
    const queryClient = useQueryClient()
    const {mutateAsync, isPending, error} = useMutation({
        mutationFn: (tutorialId: string) => watchVideo(tutorialId),
        onSuccess: () => { //refresh remaining videos
            queryClient.invalidateQueries({queryKey: ["vidAmount"]});
        },
    })

    return {
        playback: mutateAsync,
        isLoading: isPending,
        error: error,
    };
}

export function useVideosAmountLeft() {
    const {data: amount} = useSuspenseQuery({
        queryKey: ["vidAmount"],
        queryFn: () => getVideoAmountLeft()
    })

    return {
        amount,
    };
}
