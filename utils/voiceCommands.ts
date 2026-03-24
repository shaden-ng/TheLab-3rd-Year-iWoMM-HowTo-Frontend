export type VideoCommand =
    | { type: "PLAY" }
    | { type: "PAUSE" }
    | { type: "TOGGLE" }
    | { type: "RESTART" }
    | { type: "SEEK"; seconds: number }
    | { type: "GOTO_CHAPTER"; chapterIndex: number }
    | {type: "SELECT" }
    | { type: "NONE" };

function normalize(input: string) {
    return input
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s-]/gu, "")
        .trim();
}

export function parsePlayerCommand(raw: string): VideoCommand {
    const t = normalize(raw);
    const words = t.split(/\s+/); // Split into words

    const hasWord = (patterns: string[]) =>
        words.some(word => patterns.some(pattern => new RegExp(`^${pattern}$`).test(word)));

    //play
    if (hasWord(["speel", "afspelen", "start", "verder", "ga", "door"])) return { type: "PLAY" };

    //pause
    if (hasWord(["pauze", "pause", "stop"])) return { type: "PAUSE" };

    //restart
    if (hasWord(["opnieuw", "herstart", "restart", "begin"])) return { type: "RESTART" };

    //seek: back 10
    if (hasWord(["terug", "achteruit", "rewind"])) return { type: "SEEK", seconds: -10 };

    //seek: "verder 10"
    if (hasWord(["vooruit", "skip", "doorspoel"])) return { type: "SEEK", seconds: 10 };

    const chapterMatch = t.match(/\bchapter\s+(\d+)\b/);
    if (chapterMatch) {
        const index = parseInt(chapterMatch[1], 10) - 1; // chapter 1 → index 0
        return { type: "GOTO_CHAPTER", chapterIndex: index };
    }

    // "10 seconden terug"
    const secondsBack = t.match(/\b(\d+)\s*(seconden)?\s*(terug|achteruit)\b/);
    if (secondsBack) return {type: "SEEK", seconds: -Number(secondsBack[1])};

    // "10 seconden vooruit"
    const secondsForward = t.match(/\b(\d+)\s*(seconden)?\s*(vooruit|verder)\b/);
    if (secondsForward) return {type: "SEEK", seconds: Number(secondsForward[1])};

    return {type: "NONE"};
}
