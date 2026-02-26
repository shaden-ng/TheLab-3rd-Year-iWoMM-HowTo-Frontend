export type VideoCommand =
    |{type: "PLAY"}
    |{type: "PAUSE"}
    |{type: "TOGGLE"}
    |{type: "RESTART"}
    |{type: "SEEK"; seconds: number}
    |{type: "NONE"};

function normalize(input: string){
    return input
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s-]/gu, "")
        .replace(/\s+/g, "")
        .trim();
}

export function parsePlayerCommand(raw: string): VideoCommand {
    const t = normalize(raw);

    //play
    if (/\b(speel|afspelen|start|verder|ga door)\b/.test(t)) return {type: "PLAY"};

    //pause
    if (/\b(pauze|pause|stop)\b/.test(t)) return {type: "PAUSE"};

    //restart
    if (/\b(opnieuw|herstart|restart|vanaf begin)\b/.test(t)) return {type: "RESTART"};

    //seek: back 10
    const back = t.match(/\b(terug|achteruit|rewind|ga terug)\s+(\d+)\b/);
    if (back) return {type: "SEEK", seconds: -Number(back[2]) };

    //seek: "verder 10"
    const forward = t.match(/\b(vooruit|verder|skip|ga vooruit)\+s(\d+)\b/);
    if (forward) return {type: "SEEK", seconds: Number(forward[2]) };

    const secondsBack = t.match(/\b(\d+)\s*(seconden)?\s*(terug|achteruit)\b/);
    if (secondsBack) return { type: "SEEK", seconds: -Number(secondsBack[1]) };

    const secondsForward = t.match(/\b(\d+)\s*(seconden)?\s*(vooruit|verder)\b/);
    if (secondsForward) return { type: "SEEK", seconds: Number(secondsForward[1]) };

    return {type: "NONE"};
}
