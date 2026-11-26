# Explainer videos

Vertical (1080×1920, 30 fps) explainer videos rendered with Remotion from a JSON script.

## Make a video

1. Copy `videos/sky-blue/` to `videos/<slug>/` and edit `script.json`.
2. Preview: `npm run dev` (Studio shows the sample script; paste yours into the props panel to preview it).
3. Render: `npm run render -- --props=videos/<slug>/script.json` → `out/<slug>.mp4`.

The video length is calculated from the scenes: the sum of every `durationInSeconds`
minus one `transitionFrames` overlap per transition. Invalid scripts stop before rendering
with a list of the fields to fix.

## script.json

| Field | Description |
|---|---|
| `slug` | Output file name; lowercase letters, numbers and hyphens |
| `transitionFrames` | Length of each scene transition (0–60 frames) |
| `theme` | `background`, `backgroundAlt` (points scenes), `text`, `muted`, `accent`, `pointColors` |
| `scenes` | Any number of scenes, in order |

Scene types:

- `hook`: `title`, optional `subtitle`
- `points`: `heading`, `points` (1–6 strings, revealed evenly across the scene)
- `cta`: `message`, `buttonLabel`

Every scene has `durationInSeconds`. Headlines and points shrink to fit their line limits;
a console warning names any text that is still too long at the minimum size.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Open Remotion Studio |
| `npm run render -- --props=<script>` | Render an MP4 to `out/` |
| `npm run still -- --props=<script>` | Render frame 60 as a PNG |
| `npm run lint` | ESLint and TypeScript checks |
