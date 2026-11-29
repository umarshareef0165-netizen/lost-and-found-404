"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const strict_1 = __importDefault(require("node:assert/strict"));
const node_test_1 = require("node:test");
const game_1 = require("../src/lib/game");
const problem_statement_1 = require("../src/lib/problem-statement");
(0, node_test_1.describe)("scoring", () => {
    (0, node_test_1.it)("rewards faster catches more", () => {
        strict_1.default.equal((0, game_1.scoreForCatch)(100), 100);
        strict_1.default.equal((0, game_1.scoreForCatch)(800), 75);
        strict_1.default.equal((0, game_1.scoreForCatch)(2000), 50);
        strict_1.default.equal((0, game_1.scoreForCatch)(9000), 25);
        strict_1.default.ok((0, game_1.scoreForCatch)(100) > (0, game_1.scoreForCatch)(800));
    });
    (0, node_test_1.it)("ranks players by score and catches", () => {
        strict_1.default.equal((0, game_1.rankForScore)(0, 0), "Still Lost");
        strict_1.default.equal((0, game_1.rankForScore)(100, 3), "Bravely Lost 🧳");
        strict_1.default.equal((0, game_1.rankForScore)(300, 5), "Professional Wanderer 🧭");
        strict_1.default.equal((0, game_1.rankForScore)(600, 8), "Certified Page Finder 🔍");
        strict_1.default.equal((0, game_1.rankForScore)(900, 10), "Pixel Hunter Supreme 👑");
    });
});
(0, node_test_1.describe)("doors", () => {
    (0, node_test_1.it)("has exactly three doors with unique ids", () => {
        strict_1.default.equal(game_1.DOORS.length, 3);
        strict_1.default.equal(new Set(game_1.DOORS.map((d) => d.id)).size, 3);
        for (const d of game_1.DOORS) {
            strict_1.default.ok(d.message.length > 20, `${d.id} needs a real message`);
            strict_1.default.ok(d.hint.length > 10, `${d.id} needs a real hint`);
        }
    });
    (0, node_test_1.it)("returns each door by id and rejects unknown ids", () => {
        strict_1.default.equal((0, game_1.getDoor)("void").label, "The Void");
        strict_1.default.equal((0, game_1.getDoor)("loop").label, "The Loop");
        strict_1.default.equal((0, game_1.getDoor)("wayback").label, "The Wayback");
        strict_1.default.throws(() => (0, game_1.getDoor)("nope"), /Unknown door/);
    });
});
(0, node_test_1.describe)("pixel placement", () => {
    (0, node_test_1.it)("stays inside the play area", () => {
        for (let i = 0; i < 200; i++) {
            const p = (0, game_1.randomPixelPosition)(400, 300, 56);
            strict_1.default.ok(p.x >= 0 && p.x <= 344, `x=${p.x}`);
            strict_1.default.ok(p.y >= 0 && p.y <= 244, `y=${p.y}`);
        }
    });
    (0, node_test_1.it)("handles an area smaller than the pixel", () => {
        const p = (0, game_1.randomPixelPosition)(10, 10, 56);
        strict_1.default.deepEqual(p, { x: 0, y: 0 });
    });
});
(0, node_test_1.describe)("easter egg", () => {
    (0, node_test_1.it)("unlocks when the secret word is typed", () => {
        strict_1.default.equal((0, game_1.easterEggUnlocked)("I am lost"), true);
        strict_1.default.equal((0, game_1.easterEggUnlocked)("LOST"), true);
        strict_1.default.equal((0, game_1.easterEggUnlocked)("hello"), false);
        strict_1.default.equal(game_1.EASTER_EGG_WORD, "lost");
    });
});
(0, node_test_1.describe)("site search", () => {
    (0, node_test_1.it)("returns everything on an empty query", () => {
        strict_1.default.deepEqual((0, game_1.searchSiteLinks)(""), game_1.SITE_LINKS);
        strict_1.default.ok(game_1.SITE_LINKS.length >= 4, "sitemap must have real links");
    });
    (0, node_test_1.it)("finds links by label, description, or path", () => {
        strict_1.default.equal((0, game_1.searchSiteLinks)("game")[0].label, "The Game");
        strict_1.default.equal((0, game_1.searchSiteLinks)("home")[0].label, "Home");
        strict_1.default.ok((0, game_1.searchSiteLinks)("door").length >= 1);
        strict_1.default.equal((0, game_1.searchSiteLinks)("zzz-no-such-thing").length, 0);
    });
});
(0, node_test_1.describe)("game constants", () => {
    (0, node_test_1.it)("runs a 30-second round", () => {
        strict_1.default.equal(game_1.GAME_DURATION_SECONDS, 30);
    });
});
(0, node_test_1.describe)("problem-statement adapter", () => {
    (0, node_test_1.it)("starts empty until the statement drops", () => {
        strict_1.default.equal(problem_statement_1.STATEMENT, null);
        strict_1.default.equal((0, problem_statement_1.statementLoaded)(), false);
        strict_1.default.equal((0, problem_statement_1.statementBanner)(), "");
    });
});
