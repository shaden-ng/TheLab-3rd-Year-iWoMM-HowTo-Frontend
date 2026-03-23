import {Tutorial, VideoChapters, NewTutorialDto, SearchResponse} from "../models/tutorial";
import {
    getAllTutorialThemes, getVideoChapters, searchTutorial, addTutorial, getTutorial,
    getTutorialsByCreator
} from "../services/tutorialService";
import {useMutation, useQueryClient, useSuspenseQuery} from "@tanstack/react-query";

export function useSearchTutorial(query: string) {
    const { data} = useSuspenseQuery<SearchResponse>({
        queryKey: ["searchTutorial", query],
        queryFn: () => searchTutorial(query)
    })
    return {
        tutorials: data.tutorials,
        aiResult: data.aiResult
    }
}

export function useGetVideoChapters(id: string) {
    const {data: videoChapters} = useSuspenseQuery<VideoChapters[]>({
        queryKey: ["videoChapters", id],
        queryFn: () => getVideoChapters(id)
    })

    return {
        videoChapters: videoChapters,
    };
}

export function useGetAllTutorialThemes() {
    const {data: tutorialThemes} = useSuspenseQuery<string[]>({
        queryKey: ["tutorialThemes"],
        queryFn: () => getAllTutorialThemes()
    })

    return {
        tutorialThemes: tutorialThemes,
    };
}

// export function useGetSignedUrl(filename: string) {
//     const {data: signedUrl} = useSuspenseQuery<SignedUrlDto>({
//         queryKey: ["signedUrl", filename],
//         queryFn: () => getSignedUrl(filename)
//     })
//
//     return {
//         signedUrl: signedUrl,
//     };
// }

export function useAddTutorial() {
    const queryClient = useQueryClient()
    const { mutate, isPending, isError,} = useMutation({
            mutationFn: (newTutorial: NewTutorialDto) => {
                return addTutorial(newTutorial)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['searchTutorial', 'myTutorials']}),
        })

    return {
        isPending,
        isError,
        submitTutorial : mutate,
    }
}

export function useGetTutorial(tutorialId: string) {
    const {data: tutorial} = useSuspenseQuery<Tutorial>({
        queryKey: ["tutorial", tutorialId],
        queryFn: () => getTutorial(tutorialId)
    })

    return {
        tutorial: tutorial
    };
}

export function useGetTutorialsByCreator() {
    const {data: tutorials} = useSuspenseQuery<Tutorial[]>({
        queryKey: ["myTutorials"],
        queryFn: () => getTutorialsByCreator()
    })

    return {
        tutorials: tutorials,
    };
}