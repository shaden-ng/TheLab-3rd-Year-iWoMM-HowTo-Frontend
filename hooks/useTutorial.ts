import {Tutorial} from "../models/tutorial";
import {searchTutorial} from "../services/tutorialService";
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