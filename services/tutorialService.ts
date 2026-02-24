import {Tutorial} from "../models/tutorial";
import {api} from "../utils/axios";

export async function searchTutorial(title: string) {
    const {data: tutorials} = await api.get<Tutorial[]>(`/api/tutorials/search?title=${title}`);
    return tutorials;
}

