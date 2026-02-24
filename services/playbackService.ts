import {api} from "../utils/axios";
import {Playback} from "../models/playback";

export async function watchVideo(tutorialId: string) {
    const {data: playback} = await api.post<Playback>(`/api/playbacks/watch-video/${tutorialId}`);
    return playback;
}

export async function getVideoAmountLeft() {
    const {data: playback} = await api.get<number>(`/api/playbacks/videos-left`);
    return playback;
}

