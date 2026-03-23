import {api} from "../utils/axios";

export async function detectWakeWord(){
const {data} = await api.get("/api/wakeword")
    return data
}