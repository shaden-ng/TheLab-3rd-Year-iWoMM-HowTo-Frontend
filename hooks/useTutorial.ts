import {Tutorial} from "../models/tutorial";
import {searchTutorial} from "../services/tutorialService";
import {useSuspenseQuery} from "@tanstack/react-query";

export function useSearchTutorial(title: string) {
    const {data: tutorials} = useSuspenseQuery<Tutorial[]>({
        queryKey: ["searchTutorial", title],
        queryFn: () => searchTutorial(title)
    })

    return {
        tutorials: tutorials,
    };
}