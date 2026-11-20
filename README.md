# RapidShyp Engineering Journey

A static portfolio site in plain HTML, CSS and JavaScript. No build step, no dependencies.

## Run locally
- Quick: double-click `index.html`.
- Or serve the folder: `python3 -m http.server 8000`, then open http://localhost:8000.

## Where to edit content
Open `script.js`. Everything editable sits at the top, above `END OF CONTENT`:
- `PROFILE`: intro text, Engineering Snapshot metrics, and the Important Info lists.
- `TASKS`: one entry per sidebar topic, created with `mk(id, title, icon, summary, {overrides})`.

Per-task fields you can override: `context`, `contribution`, `tech`, `workflow`, `challenges`, `impact`, `links`, `learnings`, `status`.
Text in `[square brackets]` is shown highlighted as a placeholder. Replace it with real details, and add only verified metrics.

## Add each task's redirect URL
In `TASKS`, pass `url` in the overrides, for example:
`mk("b2b-rate-card", "B2B Rate Card", "tag", "...", { url: "https://your-real-link" })`
Until a real URL is set, the external-link icon shows a short reminder instead of opening a page.
Related Links use the same pattern in the `links` array.

## Add a new main task
1. Add a new `mk(...)` line to `TASKS`. The `id` becomes the hash link (`#my-new-task`).
2. Pick an icon name from the `I` object (`tag`, `msg`, `chat`, `phone`, `bell`, `alert`, `ticket`, `headset`, `chart`, `server`, `spark`), or add your own SVG path there.
3. Save and refresh. The sidebar, search, Overview and detail page update automatically.
