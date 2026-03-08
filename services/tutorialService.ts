import {SignedUrlDto, Tutorial, VideoChapters} from "../models/tutorial";
import {api} from "../utils/axios";

export async function searchTutorial(title: string) {
    const {data: tutorials} = await api.get<Tutorial[]>(`/api/tutorials/search?title=${title}`);
    return tutorials;
}

export async function getVideoChapters(id: string) {
    const {data: videoChapters} = await api.get<VideoChapters[]>(`/api/tutorials/${id}/video-chapters`);
    return videoChapters;
}

export async function getAllTutorialThemes() {
    const {data: tutorialThemes} = await api.get<string[]>(`/api/tutorials/themes`);
    return tutorialThemes;
}

export async function getSignedUrl(filename: string) {
    const { data: newTutorial } = await api.get<SignedUrlDto>(`/api/tutorials/upload?filename=${filename}`);
    return newTutorial;
}

export async function uploadVideoToGCS(videoUri: string, signedUrl: string) {
    return new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("PUT", signedUrl);
        xhr.setRequestHeader("Content-Type", "video/mp4");

        xhr.upload.onprogress = (e) => {
            if (e.lengthComputable) {
                const percent = Math.round((e.loaded / e.total) * 100);
                console.log(`Upload progress: ${percent}%`);
            }
        };

        xhr.onload = () => {
            if (xhr.status >= 200 && xhr.status < 300) {
                resolve();
            } else {
                reject(new Error(`GCS upload failed with status ${xhr.status}: ${xhr.responseText}`));
            }
        };

        xhr.onerror = () => reject(new Error("Network error during GCS upload"));
        xhr.ontimeout = () => reject(new Error("GCS upload timed out"));

        xhr.send({ uri: videoUri, type: "video/mp4", name: "upload.mp4" } as any);

    });
}