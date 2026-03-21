export type Material = {
    item: string,
    url: string,
    amount: number,
};

export type VideoChapters = {
    chapterTitle: string,
    startTime: string,
    endTime: string,
};

export type Tutorial = {
    id: string,
    creatorId: string,
    title: string,
    description: string,
    videoUrl: string,
    theme: string,
    materials: Material[],
    isApproved: boolean
};

export type NewTutorialDto = {
    title: string,
    description: string,
    videoUrl: string,
    theme: string,
    materials: Material[],
};

export type AIResultDto = {
    text: string,
    timestamp: number,
    video: string,
    tutorialId: string
};

export type SearchResponse = {
    tutorials: Tutorial[],
    aiResult: AIResultDto
}

export type SignedUrlDto = {
    signedUrl: string,
    publicUrl: string
}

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