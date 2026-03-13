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
        //.replace(/\s+/g, "")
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
    if (/\b(ga terug|terug|achteruit|rewind)\b/.test(t)) return { type: "SEEK", seconds: -10 };

    //seek: "verder 10"
    if (/\b(ga vooruit|vooruit|skip|doorspoel|ga verder)\b/.test(t)) return { type: "SEEK", seconds: 10 };

    // "10 seconden terug"
    const secondsBack = t.match(/\b(\d+)\s*(seconden)?\s*(terug|achteruit)\b/);
    if (secondsBack) return { type: "SEEK", seconds: -Number(secondsBack[1]) };

    // "10 seconden vooruit"
    const secondsForward = t.match(/\b(\d+)\s*(seconden)?\s*(vooruit|verder)\b/);
    if (secondsForward) return { type: "SEEK", seconds: Number(secondsForward[1]) };

    return {type: "NONE"};
}
