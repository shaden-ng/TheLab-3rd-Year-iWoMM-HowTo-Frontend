import {api} from "../utils/axios";
import {Engagement} from "../models/engagement";

export async function toggleLike(tutorialId: string){
    const {data} = await api.post<boolean>(`/api/engagement/${tutorialId}/toggle-like`)
    return data
}

export async function isTutorialLiked(tutorialId: string) {
    const { data } = await api.get<boolean>(`/api/engagement/${tutorialId}/is-liked`)
    return data
}

export async function tutorialEngagement(tutorialId: string){
    const {data} = await api.get<Engagement>(`/api/engagement/${tutorialId}/engagement`)
    return data
}

//couldnt get this to work
// export async function registerPlayback(tutorialId: string) {
//     await api.post(`/api/engagement/${tutorialId}/playback`);
// }