"use client";

import {
  DOORS,
  GAME_DURATION_SECONDS,
  SITE_LINKS,
  easterEggUnlocked,
  randomPixelPosition,
  rankForScore,
  scoreForCatch,
  searchSiteLinks,
  type DoorId,
} from "@/lib/game";
import { STATEMENT, statementBanner } from "@/lib/problem-statement";
import { useCallback, useEffect, useRef, useState } from "react";

const PIXEL_SIZE = 56;

export default function LostExperience() {
  return (
    <main>
      <Hero />
      <Game />
      <Doors />
      <SearchSection />
      <About />
      <Footer />
    </main>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  const [egg, setEgg] = useState(false);
  const keys = useRef("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      keys.current = (keys.current + e.key).slice(-20);
      if (easterEggUnlocked(keys.current)) setEgg(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="hero">
      {STATEMENT && <p className="statement-banner">{statementBanner()}</p>}
      <p className="kicker">ERROR 404 · PAGE NOT FOUND · BUT YOU FOUND SOMETHING BETTER</p>
      <h1 className="giant" aria-label="404">
        <span className="four">4</span>
        <span className="zero" title="Yes, this zero is alive. Scroll down and catch it.">
          0
        </span>
        <span className="four">4</span>
      </h1>
      <p className="tagline">
        This page doesn&rsquo;t exist. So instead of a dead end, you get a playground:
        a game, three suspicious doors, and one very lost pixel.
      </p>
      <div className="cta-row">
        <a className="btn primary" href="#game">
          ▶ Play: Catch the Lost Pixel
        </a>
        <a className="btn" href="/">
          ⌂ Take me home
        </a>
      </div>
      <p className="egg-hint">
        Psst — type the word <code>lost</code> anywhere on this page.{" "}
        {egg && <span className="egg-found">🎉 You found it! The pixel was inside you all along. (It wasn&rsquo;t. It&rsquo;s in the game below.)</span>}
      </p>
    </section>
  );
}

/* ---------------- Game ---------------- */

function Game() {
  const [phase, setPhase] = useState<"idle" | "playing" | "done">("idle");
  const [score, setScore] = useState(0);
  const [catches, setCatches] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION_SECONDS);
  const [pos, setPos] = useState({ x: 120, y: 90 });
  const [best, setBest] = useState(0);
  const [lastCatch, setLastCatch] = useState<string>("");
  const areaRef = useRef<HTMLDivElement>(null);
  const spawnedAt = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    try {
      setBest(Number(window.localStorage.getItem("lost-pixel-best") || 0));
    } catch {
      /* storage unavailable — best score just won't persist */
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const movePixel = useCallback(() => {
    const area = areaRef.current;
    if (!area) return;
    setPos(
      randomPixelPosition(area.clientWidth, area.clientHeight, PIXEL_SIZE),
    );
    spawnedAt.current = Date.now();
  }, []);

  const start = useCallback(() => {
    setScore(0);
    setCatches(0);
    setTimeLeft(GAME_DURATION_SECONDS);
    setLastCatch("");
    setPhase("playing");
    movePixel();
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          setPhase("done");
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }, [movePixel]);

  const catchPixel = useCallback(() => {
    if (phase !== "playing") return;
    const pts = scoreForCatch(Date.now() - spawnedAt.current);
    const newScore = score + pts;
    setScore(newScore);
    setCatches((c) => c + 1);
    setLastCatch(`+${pts} points — nice reflexes!`);
    try {
      if (newScore > best) {
        setBest(newScore);
        window.localStorage.setItem("lost-pixel-best", String(newScore));
      }
    } catch {
      /* ignore storage failures */
    }
    movePixel();
  }, [phase, score, best, movePixel]);

  return (
    <section id="game" className="section game-section">
      <h2>🕹️ Catch the Lost Pixel</h2>
      <p>
        The missing page shattered into pixels. One of them is loose in the box below.
        Catch it as many times as you can in {GAME_DURATION_SECONDS} seconds — faster catches
        score more. Best score: <strong>{best}</strong>
      </p>
      <div className="game-bar">
        <span>
          ⏱ {timeLeft}s left
        </span>
        <span>
          ⭐ Score: {score}
        </span>
        <span>
          🎯 Caught: {catches}
        </span>
        {phase === "idle" && (
          <button className="btn primary" onClick={start}>
            Start the hunt
          </button>
        )}
        {phase === "playing" && (
          <button className="btn" onClick={() => { if (timerRef.current) clearInterval(timerRef.current); setPhase("done"); }}>
            Give up (the pixel wins)
          </button>
        )}
        {phase === "done" && (
          <button className="btn primary" onClick={start}>
            Play again
          </button>
        )}
      </div>
      <div ref={areaRef} className="play-area" aria-label="Pixel hunting area">
        {phase === "idle" && (
          <p className="play-placeholder">Press “Start the hunt” — the pixel is warming up.</p>
        )}
        {phase === "playing" && (
          <button
            className="pixel"
            style={{ left: pos.x, top: pos.y, width: PIXEL_SIZE, height: PIXEL_SIZE }}
            onClick={catchPixel}
            aria-label="Catch the lost pixel"
          >
            ▣
          </button>
        )}
        {phase === "done" && (
          <div className="game-over">
            <p className="rank">{rankForScore(score, catches)}</p>
            <p>
              You caught <strong>{catches}</strong> pixel{catches === 1 ? "" : "s"} for{" "}
              <strong>{score}</strong> points.
            </p>
            <p>{score > 0 ? "The page is still lost, but you are officially good at finding things." : "Zero catches. The pixel sends its regards — and its mockery."}</p>
            <a className="btn primary" href="/">
              Take me home anyway
            </a>
          </div>
        )}
      </div>
      {lastCatch && phase === "playing" && <p className="catch-note">{lastCatch}</p>}
      {/* STATEMENT SLOT: mount statement-specific features here at hack start. */}
    </section>
  );
}

/* ---------------- Doors ---------------- */

function Doors() {
  const [open, setOpen] = useState<DoorId | null>(null);
  const door = open ? DOORS.find((d) => d.id === open) : null;
  return (
    <section id="doors" className="section">
      <h2>🚪 Three doors. Pick one.</h2>
      <p>Your page went through one of these. Choose wisely — or don&rsquo;t. All three are honest about being wrong.</p>
      <div className="doors">
        {DOORS.map((d) => (
          <button
            key={d.id}
            className={`door ${open === d.id ? "open" : ""}`}
            onClick={() => setOpen(open === d.id ? null : d.id)}
            aria-expanded={open === d.id}
          >
            <span className="door-emoji">{d.emoji}</span>
            <span className="door-label">{d.label}</span>
          </button>
        ))}
      </div>
      {door && (
        <div className="door-result" role="status">
          <h3>{door.title}</h3>
          <p>{door.message}</p>
          <p className="hint">{door.hint}</p>
          <a className="btn primary" href="/">
            ⌂ Escape to Home
          </a>
        </div>
      )}
    </section>
  );
}

/* ---------------- Search ---------------- */

function SearchSection() {
  const [q, setQ] = useState("");
  const results = searchSiteLinks(q);
  return (
    <section className="section">
      <h2>🔍 Lost something? Search the site.</h2>
      <p>The page you wanted might just be hiding under a different name. Try it — this search actually works.</p>
      <input
        className="search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Try “game”, “home”, or “door”…"
        aria-label="Search this site"
      />
      <ul className="sitemap">
        {results.map((l) => (
          <li key={l.path}>
            <a href={l.path}>{l.label}</a> — {l.description}
          </li>
        ))}
        {results.length === 0 && (
          <li>No matches — even the search results are lost. Try “home”.</li>
        )}
      </ul>
    </section>
  );
}

/* ---------------- About / Footer ---------------- */

function About() {
  return (
    <section id="about" className="section">
      <h2>ℹ️ About this 404</h2>
      <p>
        Built for the 404 Hackathon (hax.baby) by Umar Shareef — solo. The brief:{" "}
        <em>a 404 error page people will never forget.</em> So instead of an apology
        and a dead end, this page gives you something to do: a game with a real
        score, three doors with real answers, a working search, and a hidden
        easter egg. Every button on this page does something. That is the whole point.
      </p>
      <p>
        <a className="btn" href="/this-page-does-not-exist">
          See the 404 trigger for real →
        </a>
      </p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>
        Lost &amp; Found — a 404 you&rsquo;ll remember · Built by Umar Shareef for the
        404 Hackathon · <a href="/">Home</a> ·{" "}
        <a href="https://github.com/umarshareef0165-netizen/lost-and-found-404">GitHub repo</a>
      </p>
      <p className="fine">No pages were harmed in the making of this 404. One pixel escaped; it has been caught {`{many}`} times since.</p>
    </footer>
  );
}
