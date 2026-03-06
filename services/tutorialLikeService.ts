import {api} from "../utils/axios";

export async function toggleLike(tutorialId: string){
    const {data} = await api.post<boolean>(`/api/tutorial-likes/${tutorialId}`)
    return data
};

export async function isTutorialLiked(tutorialId: string) {
    const { data } = await api.get<boolean>(`/api/tutorial-likes/${tutorialId}`)
    return data
};