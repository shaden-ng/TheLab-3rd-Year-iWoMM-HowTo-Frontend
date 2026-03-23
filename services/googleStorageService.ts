import {api} from "../utils/axios";
import {SignedUrlDto} from "../models/tutorial";

export async function getSignedUrl(filename: string) {
    const { data: newTutorial } = await api.get<SignedUrlDto>(`/api/googleStorage/signed-url?filename=${filename}`);
    return newTutorial;
}

export async function uploadVideoToGCS(videoUri: string, signedUrl: string, onProgress?: (percent: number) => void) {
    return new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("PUT", signedUrl);
        xhr.setRequestHeader("Content-Type", "video/mp4");

        xhr.upload.onprogress = (e) => {
            if (e.lengthComputable) {
                const ratio = Math.min(e.loaded / e.total, 1);
                const percent = Math.round(ratio * 95);
                onProgress?.(percent);
            }
        };

        xhr.onload = () => {
            if (xhr.status >= 200 && xhr.status < 300) {
                onProgress?.(100); // GCS confirmed = done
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