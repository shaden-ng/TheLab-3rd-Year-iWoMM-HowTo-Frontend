import {useSuspenseQuery} from "@tanstack/react-query";
import {Tutorial} from "../models/tutorial";
import {searchTutorial} from "../services/tutorialService";
import {getCurrentUserInf} from "../services/userService";
import {User} from "../models/user";
import {Playbackstats} from "../models/playbackstats";

export function useGetUser() {
    const {data: user} = useSuspenseQuery<User>({
        queryKey: ["currentUser"],
        queryFn: getCurrentUserInf
    })

    return {
       user
    };
}
