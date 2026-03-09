import {api} from "../utils/axios";

export async function updateProfile(username?: string, profilePicture?: string) {
    const { data } = await api.put("/api/user/me", {
        username,
        profilePicture
    });
    return data;
}