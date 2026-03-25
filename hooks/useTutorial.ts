import {Tutorial, VideoChapters, NewTutorialDto, SearchResponse} from "../models/tutorial";
import {
    getAllTutorialThemes, getVideoChapters, searchTutorial, addTutorial, getTutorial,
    getTutorialsByCreator, getTutorialsByTheme
} from "../services/tutorialService";
import {useMutation, useQuery, useQueryClient, useSuspenseQuery} from "@tanstack/react-query";
import {api} from "../utils/axios";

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

export function useAddTutorial() {
    const queryClient = useQueryClient()
    const { mutate, isPending, isError,} = useMutation({
            mutationFn: (newTutorial: NewTutorialDto) => {
                return addTutorial(newTutorial)
            },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['searchTutorial'] });
            queryClient.invalidateQueries({ queryKey: ['myTutorials'] });
        }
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

export function useGetTutorialsByCreator(enabled: boolean) {
    const { data: tutorials } = useQuery<Tutorial[]>({
        queryKey: ["myTutorials"],
        queryFn: () => getTutorialsByCreator(),
        enabled, //so that it isn't get when user is not a creator
    });

    return {
        tutorials,
    };
}

export function useGetTutorialsByTheme(theme: string) {
    const { data: tutorials, isLoading, isError } = useSuspenseQuery<Tutorial[]>({
        queryKey: ["tutorialsByTheme", theme],
        queryFn: () => getTutorialsByTheme(theme),
        // enabled: !!theme, // only runs if theme exists
    });

    return {
        tutorials,
        isLoading,
        isError,
    };
}