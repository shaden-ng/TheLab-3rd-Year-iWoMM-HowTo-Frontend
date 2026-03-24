export type VideoCommand =
    | { type: "PLAY" }
    | { type: "PAUSE" }
    | { type: "TOGGLE" }
    | { type: "RESTART" }
    | { type: "SEEK"; seconds: number }
    | { type: "GOTO_CHAPTER"; chapterIndex: number }
    | { type: "SELECT"; videoIndex: number }
    | { type: "NAVIGATE"; route: string}
    | { type: "BACK"}
    | { type: "NONE" };

function normalize(input: string) {
    return input
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s-]/gu, "")
        .trim();
}

const numberWords: Record<string,number> = {
    "eerste": 0,
    "1": 0,
    "eerstee": 0,
    "tweede": 1,
    "2": 1,
    "tweedee": 1,
    "derde": 2,
    "3": 2,
    "derdee": 2,
}

export function parsePlayerCommand(raw: string): VideoCommand {
    const t = normalize(raw);
    const words = t.split(/\s+/); // Split into words

    const hasWord = (patterns: string[]) =>
        words.some(word => patterns.some(pattern => new RegExp(`^${pattern}$`).test(word)));

    //navigate

    if (t.includes("profiel") || t.includes("ga naar profiel") || t.includes(" open profiel") ) {
        return {type: "NAVIGATE", route: "/profile"}
    }

    if (t.includes("zoeken") || t.includes("zoek pagina") || t.includes("ga naar zoek pagina")) {
        return { type: "NAVIGATE", route: "/"}
    }

    if (t.includes("thema's")||t.includes("ga naar thema's") || t.includes("open thema's"))
        return { type: "NAVIGATE", route: "/searchByTheme"}

    if (t.includes("vorige pagina") || t.includes("vorige") ) {
        return {type: "BACK"};
    }

    //play
    if (hasWord(["speel", "afspelen", "start", "door"])) return { type: "PLAY" };

    //pause
    if (hasWord(["pauze", "pause", "stop"])) return { type: "PAUSE" };

    //restart
    if (hasWord(["opnieuw", "herstart", "restart", "begin"])) return { type: "RESTART" };

    //seek: back 10
    if (hasWord(["terug", "achteruit", "rewind"])) return { type: "SEEK", seconds: -10 };

    //seek: "verder 10"
    if (hasWord(["verder", "vooruit", "skip", "doorspoel"])) return { type: "SEEK", seconds: 10 };

    //navigate to chapter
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

    //select video
    const videoMatch = t.match(/\b(selecteer|kies|open)\s+(\d+)\b/)
    if (videoMatch){
        const index = parseInt(videoMatch[2]) -1;
        return {
            type: "SELECT",
            videoIndex: index};
    }

    for (const word of words) {
        if (numberWords[word] !== undefined) {
            if (
                t.includes("video") ||
                t.includes("open") ||
                t.includes("speel") ||
                t.includes("kies") ||
                t.includes("number")
            ) {
                return {
                    type: "SELECT",
                    videoIndex: numberWords[word],
                };
            }
        }
    }
    return {type: "NONE"};
}
