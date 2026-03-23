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

// export async function getSignedUrl(filename: string) {
//     const { data: newTutorial } = await api.get<SignedUrlDto>(`/api/tutorials/signed-url?filename=${filename}`);
//     return newTutorial;
// }

// export async function uploadVideoToGCS(videoUri: string, signedUrl: string, onProgress?: (percent: number) => void) {
//     return new Promise<void>((resolve, reject) => {
//         const xhr = new XMLHttpRequest();
//         xhr.open("PUT", signedUrl);
//         xhr.setRequestHeader("Content-Type", "video/mp4");
//
//         xhr.upload.onprogress = (e) => {
//             if (e.lengthComputable) {
//                 const ratio = Math.min(e.loaded / e.total, 1);
//                 const percent = Math.round(ratio * 95);
//                 onProgress?.(percent);
//             }
//         };
//
//         xhr.onload = () => {
//             if (xhr.status >= 200 && xhr.status < 300) {
//                 onProgress?.(100); // GCS confirmed = done
//                 resolve();
//             } else {
//                 reject(new Error(`GCS upload failed with status ${xhr.status}: ${xhr.responseText}`));
//             }
//         };
//
//         xhr.onerror = () => reject(new Error("Network error during GCS upload"));
//         xhr.ontimeout = () => reject(new Error("GCS upload timed out"));
//
//         xhr.send({ uri: videoUri, type: "video/mp4", name: "upload.mp4" } as any);
//
//     });
// }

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
