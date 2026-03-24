import * as VideoThumbnails from 'expo-video-thumbnails';

export const generateVideoThumbnail = async (videoUri: string, timeMs: number = 1000): Promise<string> => {
    const {uri} = await VideoThumbnails.getThumbnailAsync(videoUri, {time: timeMs});
    return uri;
};


export function parseTimeString(time: string) {
    const parts = time.split(":").map(Number); // ["HH","MM","SS"] → [h,m,s]

    let seconds = 0;

    if (parts.length === 3) {
        seconds = parts[0] * 3600 + parts[1] * 60 + parts[2];
    } else if (parts.length === 2) {
        seconds = parts[0] * 60 + parts[1]; // MM:SS
    } else if (parts.length === 1) {
        seconds = parts[0]; // SS
    }

    return seconds;
}

export function formatTime(seconds: number) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);

    const pad = (n: number) => n.toString().padStart(2, "0");

    return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}