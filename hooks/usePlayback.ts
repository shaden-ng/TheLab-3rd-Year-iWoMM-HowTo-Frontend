import {getVideoAmountLeft, watchVideo} from "../services/playbackService";
import {useMutation, useQueryClient, useSuspenseQuery} from "@tanstack/react-query";
import {getPlaybackStats} from "../services/playbackService";
import {Playbackstats} from "../models/playbackstats";


export function useWatchVideo() {
    const queryClient = useQueryClient()
    const {mutateAsync, isPending, error} = useMutation({
        mutationFn: (tutorialId: string) => watchVideo(tutorialId),
        onSuccess: () => { //refresh remaining videos
            queryClient.invalidateQueries({queryKey: ["vidAmount"]});
            queryClient.invalidateQueries({queryKey: ["playbackStats"]});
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

export function useGetPlaybackStats() {
    const {data: playbackStats} = useSuspenseQuery<Playbackstats>({
        queryKey: ["playbackStats"],
        queryFn: () => getPlaybackStats(),
    })

    return {
        playbackStats: playbackStats
    }
}
