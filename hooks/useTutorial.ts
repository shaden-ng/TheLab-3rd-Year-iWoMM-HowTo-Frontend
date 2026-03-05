import {Tutorial, VideoChapters} from "../models/tutorial";
import {getAllTutorialThemes, getVideoChapters, searchTutorial} from "../services/tutorialService";
import {useSuspenseQuery} from "@tanstack/react-query";

export function useSearchTutorial(title: string) {
    const {data: tutorials, isLoading, error} = useSuspenseQuery<Tutorial[]>({
        queryKey: ["searchTutorial", title],
        queryFn: () => searchTutorial(title)
    })

    return {
        tutorials: tutorials,
        isLoading: isLoading,
        error: error
    };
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