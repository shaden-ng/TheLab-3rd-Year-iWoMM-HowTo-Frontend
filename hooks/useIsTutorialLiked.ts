import {useMutation, useQueryClient, useSuspenseQuery} from "@tanstack/react-query";
import {isTutorialLiked, toggleLike} from "../services/tutorialLikeService";

export function useToggleLike() {
    const queryClient = useQueryClient()
    const {mutateAsync, isPending, error} = useMutation({
        mutationFn: (tutorialId: string) => toggleLike(tutorialId),
        onSuccess: (_, tutorialId) => {
            queryClient.invalidateQueries({queryKey: ["tutorialLike", tutorialId]})
            queryClient.invalidateQueries({queryKey: ["playbackStats"]})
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
