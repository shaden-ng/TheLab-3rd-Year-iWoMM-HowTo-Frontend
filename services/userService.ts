import {api} from "../utils/axios";
import {User} from "../models/user";

export async function getCurrentUserInf(){
const {data: user} = await api.get<User>("/api/user/me")
    return user
}