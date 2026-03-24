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
    isApproved: boolean,
    isYoutubeVideo: boolean,
};

export type NewTutorialDto = {
    title: string,
    description: string,
    videoUrl: string,
    theme: string,
    materials: Material[],
};

export type SearchResponse = {
    tutorials: Tutorial[],
    aiResult: Tutorial
}

export type SignedUrlDto = {
    signedUrl: string,
    publicUrl: string
}