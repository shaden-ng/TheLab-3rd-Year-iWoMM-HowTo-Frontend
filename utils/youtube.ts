export function extractYoutubeId(url: string): string {
    const regExp =
        /(?:youtube\.com\/(?:watch\?v=|embed\/|v\/)|youtu\.be\/)([^&\n?#]+)/;

    const match = url.match(regExp);

    return match ? match[1] : url; // fallback if already ID
}

export function youtubeThumbnailMaker(videoId: string): string {
    return `https://img.youtube.com/vi/${videoId}/0.jpg`;
}