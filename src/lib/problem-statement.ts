/**
 * ============================================================
 * PROBLEM-STATEMENT ADAPTER — READ THIS FIRST AT HACK START
 * ============================================================
 * The official problem statement drops at hack start:
 *   Sat Nov 29, 2026, 4:47 PM PKT (03:47 AM PT).
 *
 * This file is the ONE place where statement-specific
 * requirements land. Everything else (game, doors, search,
 * easter eggs, styling) is generic and stays untouched.
 *
 * HOW TO ADAPT (fast path, ~15 min):
 *   1. Read the statement and fill in `STATEMENT` below:
 *      - title / theme / required features / judging criteria
 *      - any required copy, links, or demo flows.
 *   2. If the statement demands a feature, implement it in
 *      `src/components/` as a new component and mount it in
 *      `src/components/LostExperience.tsx` at the marked
 *      `<StatementSlot />` anchor — do NOT rewrite the
 *      existing experience.
 *   3. If the statement changes the scoring/judging, add the
 *      rule here as a pure function and cover it with a test
 *      in `tests/game.test.ts` before wiring it into the UI.
 *   4. Re-run `npm test && npm run build`, redeploy with
 *      the Vercel helper, and re-verify the live URL with curl.
 *
 * Until the statement drops, `STATEMENT` stays null and the
 * experience below renders the generic "lost page" version.
 * ============================================================
 */

export interface ProblemStatement {
  /** Short title of the brief, exactly as published. */
  title: string;
  /** One-line theme, e.g. "a 404 page people will never forget". */
  theme: string;
  /** Verbatim required features / acceptance criteria. */
  requirements: string[];
  /** Judging criteria, if published. */
  judgingCriteria: string[];
  /** Anything the statement forbids or mandates (links, branding…). */
  constraints: string[];
}

/** Fill this in the moment the statement drops. Until then: null. */
export const STATEMENT: ProblemStatement | null = null;

export function statementLoaded(): boolean {
  return STATEMENT !== null;
}

/** Human-readable banner line shown above the experience once loaded. */
export function statementBanner(): string {
  if (!STATEMENT) return "";
  return `${STATEMENT.title} — ${STATEMENT.theme}`;
}
