import {useSuspenseQuery} from "@tanstack/react-query";
import {getCurrentUserInf} from "../services/userService";
import {User} from "../models/user";

export function useGetUser() {
    const {data: user} = useSuspenseQuery<User>({
        queryKey: ["currentUser"],
        queryFn: getCurrentUserInf
    })

    return {
       user
    };
}
