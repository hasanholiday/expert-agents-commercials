# Expert Agents Commercials

Vertical (1080x1920) video ads for Expert Agents, built with [Remotion](https://www.remotion.dev).

## Change the ad (no coding)
1. Open `src/config.ts` and click the pencil icon.
2. Change the words, colors, or scene lengths (in seconds).
3. Click **Commit changes**.

## Get the MP4
Every commit renders a new video automatically:
**Actions** tab → latest **Render video** run → **Artifacts** → download **videos**.

To render without changing anything: **Actions** → **Render video** → **Run workflow**.

## Add music
Upload an MP3 to `public/music.mp3`, then in `src/Commercial.tsx` change `USE_MUSIC = false` to `true`.

## Edit with AI (Bolt)
Import this repo into bolt.new and prompt changes. Keep all text and colors in `src/config.ts`.

## Run on a computer
```bash
npm install
npm run dev      # live preview
npm run render   # saves out/expert-agents-ad.mp4
```
