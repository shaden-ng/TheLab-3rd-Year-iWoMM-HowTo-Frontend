import {api} from "../utils/axios";
import {Playback} from "../models/playback";
import {Playbackstats} from "../models/playbackstats";

export async function watchVideo(tutorialId: string) {
    const {data: playback} = await api.post<Playback>(`/api/playbacks/watch-video/${tutorialId}`);
    return playback;
}

export async function getVideoAmountLeft() {
    const {data: playback} = await api.get<number>(`/api/playbacks/videos-left`);
    return playback;
}

export async function getPlaybackStats() {
    const { data: playbackStats } = await api.get<Playbackstats>("/api/playbacks/me/stats");
    return playbackStats;
}

