import {Tutorial} from "../models/tutorial";
import {api} from "../utils/axios";

export async function searchTutorial(title: string) {
    const {data: rooms} = await api.get<Tutorial[]>(`/search?title=${title}`);
    return rooms;
}