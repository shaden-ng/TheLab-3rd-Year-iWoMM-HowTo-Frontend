import { useMutation, useQueryClient } from "@tanstack/react-query";
import {updateProfile } from "../services/profileService";

export function useUpdateProfile() {
    const queryClient = useQueryClient();

    const { mutateAsync, isPending, error } = useMutation({
        mutationFn: (data: { username?: string; profilePicture?: string }) =>
            updateProfile(data.username, data.profilePicture),


        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["currentUser"] });
        },
    });

    return {
        updateProfile: mutateAsync,
        isLoading: isPending,
        error,
    };
}