# Lost & Found — The 404 You'll Never Forget

Built solo by **Umar Shareef** for the **404 Hackathon** (hax.baby),
Sat Nov 29, 4:47 PM PKT – Sun Nov 30, 4:47 PM PKT (24h).
The brief: *a 404 error page people will never forget.*

## The concept

Most 404 pages apologise and die. This one plays back. Instead of a dead
end, a lost visitor gets a playground:

- **A giant animated 404** — the middle `0` wobbles, alive, daring you to scroll down.
- **🕹️ Catch the Lost Pixel** — a real 30-second game. The missing page
  shattered into pixels; one is loose in the box. Faster catches score more
  (100 / 75 / 50 / 25 pts), with a rank at the end
  (Bravely Lost → Pixel Hunter Supreme 👑) and a best score saved in
  localStorage.
- **🚪 Three Doors** — The Void, The Loop, The Wayback. Each opens a real,
  funny answer and an honest hint. Every door leads back Home.
- **🔍 A search that actually works** — filters a real mini-sitemap; try
  "game", "home", or "door".
- **🥚 Easter egg** — type the word `lost` anywhere on the page.
- **Zero dead buttons.** Every control on the page does something, and every
  route that doesn't exist renders this experience via `not-found.tsx`.

## Tech

Next.js 16 · React 19 · TypeScript · plain CSS (no paid services, $0 spent).
Pure game logic lives in `src/lib/game.ts` and is fully unit-tested.

## Run it

```bash
npm install
npm test        # 11 unit tests (node:test)
npm run dev     # http://localhost:3000
npm run build
```

## Adapting to the problem statement

The official statement drops at hack start (Sat Nov 29, 4:47 PM PKT).
`src/lib/problem-statement.ts` is the single adapter file — fill in
`STATEMENT` there, mount any statement-specific feature at the
`<StatementSlot />` anchor in `src/components/LostExperience.tsx`,
add a test, rebuild, redeploy. See the header comment in that file.

## Submission checklist (Sun Nov 30, 04:47–16:47 PKT)

- [x] Live site (Vercel production) — https://lost-and-found-404-pjr403ci4-umarshareef0165-7088s-projects.vercel.app (verified HTTP 200, renders the full experience)
- [ ] Broken link — any unknown URL on the live site, e.g.
      https://lost-and-found-404-pjr403ci4-umarshareef0165-7088s-projects.vercel.app/this-page-does-not-exist (verified HTTP 404, renders the same experience)
- [x] Public GitHub repo — https://github.com/umarshareef0165-netizen/lost-and-found-404
- [ ] Submit on hax.baby — **needs the user's GO; not submitted by the agent**
