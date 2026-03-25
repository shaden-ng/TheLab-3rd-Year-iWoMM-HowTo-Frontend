import {Tutorial, VideoChapters, NewTutorialDto, SearchResponse} from "../models/tutorial";
import {api} from "../utils/axios";


export async function searchTutorial(query: string): Promise<SearchResponse> {
    const { data } = await api.get<SearchResponse>(
        `/api/tutorials/search?query=${query}`
    )

    return {
        aiResult: data.aiResult,
        tutorials: data.tutorials
    }
}

export async function getVideoChapters(id: string) {
    const {data: videoChapters} = await api.get<VideoChapters[]>(`/api/tutorials/${id}/video-chapters`);
    return videoChapters;
}

export async function getAllTutorialThemes() {
    const {data: tutorialThemes} = await api.get<string[]>(`/api/tutorials/themes`);
    return tutorialThemes;
}

export async function addTutorial(newTutorial: NewTutorialDto) {
    const {data: tutorial} = await api.post<Tutorial>(`/api/tutorials`, newTutorial);
    return tutorial;
}

export async function getTutorial(tutorialId: string) {
    const {data: tutorial} = await api.get<Tutorial>(`/api/tutorials/${tutorialId}`);
    return tutorial;
}

export async function getTutorialsByCreator() {
    const {data: tutorial} = await api.get<Tutorial[]>(`/api/tutorials/mine`);
    return tutorial;
}

export async function getTutorialsByTheme(theme: string){
    const { data: tutorial } = await api.get<Tutorial[]>(
        `/api/tutorials/by-theme?theme=${theme}`
    );
    return tutorial;
}
