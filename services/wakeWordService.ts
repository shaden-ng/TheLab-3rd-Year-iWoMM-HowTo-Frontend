import {api} from "../utils/axios";

export async function detectWakeWord(){
const {data} = await api.get("/api/wakeword")
    return data
}

export async function resumeListening(){
    const {data} = await api.post("/api/resume")
    return {data}
}

export async function pauseListening(){
    const {data} = await api.post("/api/pause")
    return {data}
}