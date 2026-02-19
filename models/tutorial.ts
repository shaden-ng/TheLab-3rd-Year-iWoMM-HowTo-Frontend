export type Material = {
    item: string,
    url: string,
    amount: number,
}

export type Tutorial = {
    id: string,
    title: string,
    description: string,
    videoUrl: string,
    theme: string,
    materials: Material[],
    isApproved: boolean
}