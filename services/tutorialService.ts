import {Tutorial, VideoChapters} from "../models/tutorial";
import {api} from "../utils/axios";

export async function searchTutorial(title: string) {
    const {data: tutorials} = await api.get<Tutorial[]>(`/api/tutorials/search?title=${title}`);
    return tutorials;
}

export async function getVideoChapters(id: string) {
    const {data: videoChapters} = await api.get<VideoChapters[]>(`/api/tutorials/${id}/video-chapters`);
    return videoChapters;
}

