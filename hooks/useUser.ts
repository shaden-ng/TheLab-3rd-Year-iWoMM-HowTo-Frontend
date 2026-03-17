import {useMutation, useQueryClient, useSuspenseQuery} from "@tanstack/react-query";
import {getCurrentUserInf, sendCreatorRequest, sendPremiumRequest} from "../services/userService";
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

export function useSendPremiumRequest() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: sendPremiumRequest,
        onSuccess: () => queryClient.invalidateQueries({queryKey: ['currentUser']})
    });
}

export function useSendCreatorRequest() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: sendCreatorRequest,
        onSuccess: () => queryClient.invalidateQueries({queryKey: ['currentUser']})
    });
}

