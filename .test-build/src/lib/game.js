"use strict";
/**
 * Pure game logic for the Lost & Found 404 experience.
 * Framework-free on purpose: every function here is unit-tested
 * (see tests/game.test.ts) and can be reused wherever the
 * problem statement asks for scoring / progress / easter eggs.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.GAME_DURATION_MS = exports.GAME_DURATION_SECONDS = exports.SITE_LINKS = exports.EASTER_EGG_WORD = exports.DOORS = void 0;
exports.getDoor = getDoor;
exports.scoreForCatch = scoreForCatch;
exports.rankForScore = rankForScore;
exports.randomPixelPosition = randomPixelPosition;
exports.easterEggUnlocked = easterEggUnlocked;
exports.searchSiteLinks = searchSiteLinks;
exports.DOORS = [
    {
        id: "void",
        label: "The Void",
        emoji: "🕳️",
        title: "You opened The Void",
        message: "It's dark in here. Very dark. On the bright side, the Wi-Fi is excellent and nobody can find you either.",
        hint: "The Void keeps what it takes. Your page is in here somewhere.",
    },
    {
        id: "loop",
        label: "The Loop",
        emoji: "🔁",
        title: "You entered The Loop",
        message: "You have been here before. You will be here again. The Loop has no exit — only a 'back' button, which is also a loop.",
        hint: "Breaking the loop: press the Home button. It actually works. We checked.",
    },
    {
        id: "wayback",
        label: "The Wayback",
        emoji: "🕰️",
        title: "You found The Wayback",
        message: "Congratulations — this page existed in 2009. It had a hit counter, a guestbook, and a MIDI file that autoplayed. Be grateful it's gone.",
        hint: "Some pages belong to history. This one belongs to the future: Home.",
    },
];
function getDoor(id) {
    const door = exports.DOORS.find((d) => d.id === id);
    if (!door)
        throw new Error(`Unknown door: ${id}`);
    return door;
}
/** Score for catching a pixel: faster catches are worth more. */
function scoreForCatch(elapsedMs) {
    if (elapsedMs <= 0)
        return 100;
    if (elapsedMs < 500)
        return 100;
    if (elapsedMs < 1200)
        return 75;
    if (elapsedMs < 2500)
        return 50;
    return 25;
}
function rankForScore(score, catches) {
    if (catches === 0)
        return "Still Lost";
    if (score >= 800)
        return "Pixel Hunter Supreme 👑";
    if (score >= 500)
        return "Certified Page Finder 🔍";
    if (score >= 250)
        return "Professional Wanderer 🧭";
    return "Bravely Lost 🧳";
}
/** Random position inside the play area, keeping the pixel fully visible. */
function randomPixelPosition(areaWidth, areaHeight, pixelSize, random = Math.random) {
    const maxX = Math.max(0, areaWidth - pixelSize);
    const maxY = Math.max(0, areaHeight - pixelSize);
    return { x: Math.floor(random() * (maxX + 1)), y: Math.floor(random() * (maxY + 1)) };
}
/** The secret word that unlocks the easter egg. Typing it anywhere works. */
exports.EASTER_EGG_WORD = "lost";
function easterEggUnlocked(typedKeys) {
    return typedKeys.toLowerCase().includes(exports.EASTER_EGG_WORD);
}
exports.SITE_LINKS = [
    { label: "Home", path: "/", description: "The one page that definitely exists." },
    { label: "The Game", path: "/#game", description: "Catch the Lost Pixel in 30 seconds." },
    { label: "Three Doors", path: "/#doors", description: "Pick a door. Any door. All of them are wrong." },
    { label: "Broken Link Demo", path: "/this-page-does-not-exist", description: "Proof this 404 actually 404s." },
    { label: "About the 404", path: "/#about", description: "Why this page exists and what it is for." },
];
function searchSiteLinks(query) {
    const q = query.trim().toLowerCase();
    if (!q)
        return exports.SITE_LINKS;
    return exports.SITE_LINKS.filter((l) => l.label.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        l.path.toLowerCase().includes(q));
}
exports.GAME_DURATION_SECONDS = 30;
exports.GAME_DURATION_MS = exports.GAME_DURATION_SECONDS * 1000;
