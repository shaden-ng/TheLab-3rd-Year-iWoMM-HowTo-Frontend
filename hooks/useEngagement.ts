import {useMutation, useQueryClient, useSuspenseQuery} from "@tanstack/react-query";
import {isTutorialLiked, toggleLike, tutorialEngagement} from "../services/engagementService";
import {Engagement} from "../models/engagement";

export function useToggleLike() {
    const queryClient = useQueryClient()
    const {mutateAsync, isPending, error} = useMutation({
        mutationFn: (tutorialId: string) => toggleLike(tutorialId),
        onSuccess: (_, tutorialId) => {
            queryClient.invalidateQueries({queryKey: ["tutorialLike", tutorialId]})
            // queryClient.invalidateQueries({queryKey: ["playbackStats"]})
            queryClient.invalidateQueries({queryKey: ["engagement", tutorialId]})
        }
    })
    return {
        toggleLike: mutateAsync,
        isLoading: isPending,
        error
    }
}

export function useIsTutorialLiked(tutorialId: string){
    const {data: liked} = useSuspenseQuery<boolean>({
        queryKey: ["tutorialLike", tutorialId],
        queryFn: () => isTutorialLiked(tutorialId)
    })
    return {liked}
}

export function useTutorialEngagement(tutorialId: string){
    const {data: engagement} = useSuspenseQuery<Engagement>({
        queryKey: ["engagement", tutorialId],
        queryFn: () => tutorialEngagement(tutorialId)
    })
    return {engagement}
}

// couldnt get this to work
// export function useRegisterPlayback() {
//     const queryClient = useQueryClient();
//
//     const { mutateAsync } = useMutation({
//         mutationFn: (tutorialId: string) => registerPlayback(tutorialId),
//         onSuccess: (_, tutorialId) => {
//             queryClient.invalidateQueries({
//                 queryKey: ["engagement", tutorialId],
//             });
//         },
//     });
//
//     return { registerPlayback: mutateAsync };
// }