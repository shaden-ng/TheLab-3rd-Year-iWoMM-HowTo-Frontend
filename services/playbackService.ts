import {api} from "../utils/axios";
import {Playback} from "../models/playback";

export async function watchVideo(tutorialId: string) {
    const {data: playback} = await api.post<Playback>(`/api/playbacks/watch-video/${tutorialId}`);
    return playback;
}

