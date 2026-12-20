# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

The owner speaks Hebrew (often voice-typed and garbled); answer in Hebrew. They are not a professional programmer:
explain step by step, with the names of the buttons to press. `README.md` (Hebrew) describes the product. Commit and
push only when the owner asks. Never copy secrets (API keys, Google Cloud keys) from other projects without the
owner's OK.

**Status (17/12/2026):** first skeleton runs in the browser: home (falling code, glitch title, glitch of the day, 6 topics), topic list, item page (quote, text, "not medical advice" card, video and source links that open outside the app, Save), favorites (kept on the phone). 14 sample items in `app/src/content/items.ts`. Owner 17/12/2026: "more visual, like a news site" - every story has a picture or a video: `app/src/content/media.ts` (pictures per item and per topic, checked YouTube videos), `components/cover.tsx`; cards: hero (big picture), row (small picture left), tile (WATCH strip on the home screen). All 14 items have the owner's own AI picture (Google Flow; prompts in `content/picture-prompts.md`; from picture 6 on: colorful, not only black-green - owner 17/12/2026), in `app/assets/pictures` (1280px, made by `scripts/shrink-pictures.ps1`; originals in `content/pictures-original`), listed in `ownPictures` in `media.ts`; the Commons pictures stay as fallback and for the topics. GitHub: Avraham72/Creation-Glitch (private). App icon (owner 17/12/2026): a neon eye with a galaxy iris and a glitch streak, made in Flow (original in `content/pictures-original/icon.jpg`); `app/assets/icon/` has icon.png (1024), adaptive.png (the eye at 72% so it fits Android's round safe zone, on black), splash.png, favicon.png. Next: the owner's own items; EAS build.

## Product (decided with the owner, 17/12/2026; replaces the first "visual journey" idea)
- A reading / browsing library ("עיון") of "glitches in creation": items that suggest the physical world is not all
  there is - spirit over matter, consciousness, the existence of God, quantum physics, Kabbalah. Goal: wake the user up
  from the illusion that what they see is all that exists.
- Item types: article, video (YouTube / other links), quote, experience (a person's story), link.
- Focus (owner, 17/12/2026): the physical world is an illusion and only a small part ("a small percent") of what exists; the world of consciousness is the main thing; powers above nature: healing beyond nature, miracles, mind over matter. Pick items for this focus first.
- Topics in the app (`topics` in `items.ts`): The 5% World, Consciousness First, Mind Over Matter, Beyond Nature, Quantum Glitches, The Hidden World (Kabbalah).
- Audience: young people. Short, simple, modern texts.
- Look: cyber / Matrix: black background, glowing green, falling code, gentle glitch effects.
- Platform: Android phone first (code stays iOS-ready). Language: English only.
- Free, no accounts. Favorites are kept on the phone.
- Not decided yet: whether content lives in the app or in an online file (add items without a new build), sharing,
  app icon. (A "glitch of the day" on the home screen is in: one item per day, by date.)

## Content rules
- Copy any Hebrew letters, divine names or sources the owner gives exactly; never invent or guess a divine name or a
  quote - ask the owner. Every quote needs a real, checked source (who, where, when); many "scientist quotes" on the
  web are fake - leave out what cannot be checked.
- Science must be stated correctly (what the experiment really shows), then the spiritual reading as a reading
  ("Some see here...", "Kabbalah teaches..."), so a skeptical reader is not lost; no health or medical claims.
- Healing / mind over matter - hard rules (Google Play rejects misleading health claims; this protects users): never say or suggest that belief, meditation, prayer or any practice cures an illness; never suggest replacing, stopping or changing medical treatment; no stories that end with "stopped the medicine and was healed". Such items get `health: true`, which shows the "Not medical advice" card. Risky practices (breathing methods, cold) carry a safety line.
- Video links: only a link to a video that was opened and checked, or a YouTube search link; never write a video ID that was not seen.
- The owner's pictures are made by the owner in Google Flow (https://flow.google.com/) on its free plan (daily free credits; owner 17/12/2026). Flow has no API: Claude writes the prompts, the owner makes and downloads the pictures.
- Pictures from the internet: Wikimedia Commons only, public domain / CC0 / CC BY / CC BY-SA (no NC/ND), loaded from upload.wikimedia.org (960px thumbs; needs internet), with the credit line (author, license) shown under the picture on the item page - required by CC BY. Check each URL returns an image.
- Videos: link or embed (YouTube player), never download or re-upload other people's videos.
- Flashing glitch effects must stay gentle (no fast full-screen flashing; respect the phone's "reduce motion" setting),
  for users sensitive to flashing light.

## Stack (same as the owner's Healing Vibes app)
- Expo (SDK ~58) + Expo Router + TypeScript in `app/` (routes in `app/src/app/`), AsyncStorage for favorites. Built for Android
  with EAS: Expo project avraham72/creation-glitch (ID in `app.json`), keystore kept by Expo. APK: `cd app && npx.cmd eas-cli build -p android --profile preview` (GitHub user Avraham72).
- Web version (PWA, owner 20/12/2026): `web/` = Vite + React + react-router (HashRouter, `base: './'`) + vite-plugin-pwa (works offline, can be installed). It imports the content straight from `app/src/content` (one source of truth; a small plugin in `web/vite.config.ts` turns media.ts's `require()` pictures into imports), so a new item shows in both. Screens and CSS in `web/src` mirror the app's screens; keep the two in step. Icons: `cd web && npm.cmd run icons` (from `app/assets/icon`). Check: `cd web && npm.cmd run build`. Preview: launch.json "pwa-preview" (built, with service worker, port 8094) or "pwa-dev" (8093). Published by `.github/workflows/pages.yml` on every push to main that touches web/ or the content (GitHub Pages source: "GitHub Actions").
- Browser preview: `.claude/launch.json` "app-web" (port 8092). Checks (no test suite): `cd app && npx.cmd tsc --noEmit && npx.cmd eslint src`.
- `components/code-rain.tsx` (falling code) and `components/glitch-text.tsx` (red/cyan jitter) stop when the phone asks for reduced motion (`lib/reduce-motion.ts`).

## Windows notes
- Use `npx.cmd` (PowerShell blocks `npx.ps1`). No Python here - scripts are Node.
- `Set-Content` / `Out-File -Encoding utf8` write a BOM that breaks JSON/JS readers: write files with the editor tools.
- Double quotes in `git commit -m` break in PowerShell 5.1: use `git commit -F <file>`.
