import {api} from "../utils/axios";
import {User} from "../models/user";
import {Playbackstats} from "../models/playbackstats";

export async function getCurrentUserInf(){
const {data: user} = await api.get<User>("/api/user/me")
    return user
}

export async function sendPremiumRequest(){
    const {data} = await api.post("/api/user/request/premium")
    return data
}

export async function sendCreatorRequest(){
    const {data} = await api.post("/api/user/request/creator")
    return data
}

