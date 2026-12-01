# Expert Agents Commercials

Cinematic vertical (1080x1920) video ads for Expert Agents, built with [Remotion](https://www.remotion.dev).
Brand assets (logo, colors, fonts, robot photos) come from expertagents.world.

## Two videos, rendered on every commit
- `ExpertAgentsAd.mp4` — 26s cinematic version (organic posts, website). Words in `src/config.ts`.
- `MetaAd15.mp4` — 15s paid ad for Facebook + Instagram Reels/Stories. Words in `src/meta/metaConfig.ts`. Text stays inside the Reels safe zone.

## Change the ad (no coding)
1. Open `src/config.ts` and click the pencil icon.
2. Change the words, colors, images, or scene lengths (seconds).
3. Click **Commit changes**.

## Get the MP4
Every commit renders a new video automatically:
**Actions** → latest **Render video** run → **Artifacts** → download **videos**.
To render without changing anything: **Actions** → **Render video** → **Run workflow**.

## What's where
| File | What it controls |
|---|---|
| `src/config.ts` | All words, colors, images, scene lengths, sound on/off |
| `src/scenes/Scenes.tsx` | The 7 scenes (cold open, problem, turn, hero, roles, unison, logo) |
| `src/components/cinema.tsx` | Film grain, vignette, light streaks, particles, camera moves, text reveals |
| `src/components/Logo.tsx` | The animated EA logo (real vector paths from the website) |
| `src/Commercial.tsx` | Scene order and sound-effect timing |
| `public/images/` | Robot photos |
| `public/sfx/` | Original sound design (regenerate with `python3 tools/make-sfx.py`) |

## Swap in licensed music
Replace `public/sfx/drone.mp3` with your own track (same name). Use music you have rights to.

## Edit with AI (Bolt)
Import this repo into bolt.new and prompt changes. Keep text and colors in `src/config.ts`.

## Run on a computer
```bash
npm install
npm run dev      # live preview
npm run render   # saves out/expert-agents-ad.mp4
```
