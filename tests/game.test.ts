import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  DOORS,
  EASTER_EGG_WORD,
  GAME_DURATION_SECONDS,
  SITE_LINKS,
  easterEggUnlocked,
  getDoor,
  randomPixelPosition,
  rankForScore,
  scoreForCatch,
  searchSiteLinks,
} from "../src/lib/game";
import { STATEMENT, statementBanner, statementLoaded } from "../src/lib/problem-statement";

describe("scoring", () => {
  it("rewards faster catches more", () => {
    assert.equal(scoreForCatch(100), 100);
    assert.equal(scoreForCatch(800), 75);
    assert.equal(scoreForCatch(2000), 50);
    assert.equal(scoreForCatch(9000), 25);
    assert.ok(scoreForCatch(100) > scoreForCatch(800));
  });

  it("ranks players by score and catches", () => {
    assert.equal(rankForScore(0, 0), "Still Lost");
    assert.equal(rankForScore(100, 3), "Bravely Lost 🧳");
    assert.equal(rankForScore(300, 5), "Professional Wanderer 🧭");
    assert.equal(rankForScore(600, 8), "Certified Page Finder 🔍");
    assert.equal(rankForScore(900, 10), "Pixel Hunter Supreme 👑");
  });
});

describe("doors", () => {
  it("has exactly three doors with unique ids", () => {
    assert.equal(DOORS.length, 3);
    assert.equal(new Set(DOORS.map((d) => d.id)).size, 3);
    for (const d of DOORS) {
      assert.ok(d.message.length > 20, `${d.id} needs a real message`);
      assert.ok(d.hint.length > 10, `${d.id} needs a real hint`);
    }
  });

  it("returns each door by id and rejects unknown ids", () => {
    assert.equal(getDoor("void").label, "The Void");
    assert.equal(getDoor("loop").label, "The Loop");
    assert.equal(getDoor("wayback").label, "The Wayback");
    assert.throws(() => getDoor("nope" as never), /Unknown door/);
  });
});

describe("pixel placement", () => {
  it("stays inside the play area", () => {
    for (let i = 0; i < 200; i++) {
      const p = randomPixelPosition(400, 300, 56);
      assert.ok(p.x >= 0 && p.x <= 344, `x=${p.x}`);
      assert.ok(p.y >= 0 && p.y <= 244, `y=${p.y}`);
    }
  });

  it("handles an area smaller than the pixel", () => {
    const p = randomPixelPosition(10, 10, 56);
    assert.deepEqual(p, { x: 0, y: 0 });
  });
});

describe("easter egg", () => {
  it("unlocks when the secret word is typed", () => {
    assert.equal(easterEggUnlocked("I am lost"), true);
    assert.equal(easterEggUnlocked("LOST"), true);
    assert.equal(easterEggUnlocked("hello"), false);
    assert.equal(EASTER_EGG_WORD, "lost");
  });
});

describe("site search", () => {
  it("returns everything on an empty query", () => {
    assert.deepEqual(searchSiteLinks(""), SITE_LINKS);
    assert.ok(SITE_LINKS.length >= 4, "sitemap must have real links");
  });

  it("finds links by label, description, or path", () => {
    assert.equal(searchSiteLinks("game")[0].label, "The Game");
    assert.equal(searchSiteLinks("home")[0].label, "Home");
    assert.ok(searchSiteLinks("door").length >= 1);
    assert.equal(searchSiteLinks("zzz-no-such-thing").length, 0);
  });
});

describe("game constants", () => {
  it("runs a 30-second round", () => {
    assert.equal(GAME_DURATION_SECONDS, 30);
  });
});

describe("problem-statement adapter", () => {
  it("starts empty until the statement drops", () => {
    assert.equal(STATEMENT, null);
    assert.equal(statementLoaded(), false);
    assert.equal(statementBanner(), "");
  });
});
