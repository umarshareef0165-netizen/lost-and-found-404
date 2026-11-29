/**
 * Pure game logic for the Lost & Found 404 experience.
 * Framework-free on purpose: every function here is unit-tested
 * (see tests/game.test.ts) and can be reused wherever the
 * problem statement asks for scoring / progress / easter eggs.
 */

export type DoorId = "void" | "loop" | "wayback";

export interface Door {
  id: DoorId;
  label: string;
  emoji: string;
  title: string;
  message: string;
  hint: string;
}

export const DOORS: Door[] = [
  {
    id: "void",
    label: "The Void",
    emoji: "🕳️",
    title: "You opened The Void",
    message:
      "It's dark in here. Very dark. On the bright side, the Wi-Fi is excellent and nobody can find you either.",
    hint: "The Void keeps what it takes. Your page is in here somewhere.",
  },
  {
    id: "loop",
    label: "The Loop",
    emoji: "🔁",
    title: "You entered The Loop",
    message:
      "You have been here before. You will be here again. The Loop has no exit — only a 'back' button, which is also a loop.",
    hint: "Breaking the loop: press the Home button. It actually works. We checked.",
  },
  {
    id: "wayback",
    label: "The Wayback",
    emoji: "🕰️",
    title: "You found The Wayback",
    message:
      "Congratulations — this page existed in 2009. It had a hit counter, a guestbook, and a MIDI file that autoplayed. Be grateful it's gone.",
    hint: "Some pages belong to history. This one belongs to the future: Home.",
  },
];

export function getDoor(id: DoorId): Door {
  const door = DOORS.find((d) => d.id === id);
  if (!door) throw new Error(`Unknown door: ${id}`);
  return door;
}

/** Score for catching a pixel: faster catches are worth more. */
export function scoreForCatch(elapsedMs: number): number {
  if (elapsedMs <= 0) return 100;
  if (elapsedMs < 500) return 100;
  if (elapsedMs < 1200) return 75;
  if (elapsedMs < 2500) return 50;
  return 25;
}

export function rankForScore(score: number, catches: number): string {
  if (catches === 0) return "Still Lost";
  if (score >= 800) return "Pixel Hunter Supreme 👑";
  if (score >= 500) return "Certified Page Finder 🔍";
  if (score >= 250) return "Professional Wanderer 🧭";
  return "Bravely Lost 🧳";
}

/** Random position inside the play area, keeping the pixel fully visible. */
export function randomPixelPosition(
  areaWidth: number,
  areaHeight: number,
  pixelSize: number,
  random: () => number = Math.random,
): { x: number; y: number } {
  const maxX = Math.max(0, areaWidth - pixelSize);
  const maxY = Math.max(0, areaHeight - pixelSize);
  return { x: Math.floor(random() * (maxX + 1)), y: Math.floor(random() * (maxY + 1)) };
}

/** The secret word that unlocks the easter egg. Typing it anywhere works. */
export const EASTER_EGG_WORD = "lost";

export function easterEggUnlocked(typedKeys: string): boolean {
  return typedKeys.toLowerCase().includes(EASTER_EGG_WORD);
}

export interface SiteLink {
  label: string;
  path: string;
  description: string;
}

export const SITE_LINKS: SiteLink[] = [
  { label: "Home", path: "/", description: "The one page that definitely exists." },
  { label: "The Game", path: "/#game", description: "Catch the Lost Pixel in 30 seconds." },
  { label: "Three Doors", path: "/#doors", description: "Pick a door. Any door. All of them are wrong." },
  { label: "Broken Link Demo", path: "/this-page-does-not-exist", description: "Proof this 404 actually 404s." },
  { label: "About the 404", path: "/#about", description: "Why this page exists and what it is for." },
];

export function searchSiteLinks(query: string): SiteLink[] {
  const q = query.trim().toLowerCase();
  if (!q) return SITE_LINKS;
  return SITE_LINKS.filter(
    (l) =>
      l.label.toLowerCase().includes(q) ||
      l.description.toLowerCase().includes(q) ||
      l.path.toLowerCase().includes(q),
  );
}

export const GAME_DURATION_SECONDS = 30;
export const GAME_DURATION_MS = GAME_DURATION_SECONDS * 1000;
