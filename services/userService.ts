import {api} from "../utils/axios";
import {User} from "../models/user";
import {Playbackstats} from "../models/playbackstats";

export async function getCurrentUserInf(){
const {data: user} = await api.get<User>("/api/user/me")
    return user
}
