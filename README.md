# FaithTech Metro Manila Hackathon Archive

Every project built at the FaithTech Metro Manila Hackathon: its repo, live demo, screenshot and team, so the work can be picked up and continued after the event.

A static site with no build step, served by GitHub Pages from the root of `main`.

## Add or fix a project

1. Edit [`projects.js`](projects.js): one object per project. The fields are documented at the top of the file.
2. Put the screenshot in `shots/` (desktop at 1440×900, or phone at 414×860 with `shotFit: "phone"`).
3. Open a pull request.

To add a new year, add an entry to `events` and tag its projects with that event's `id`.

## Preview locally

```bash
python -m http.server 5181
```

Then open http://localhost:5181. Opening `index.html` directly from disk also works.
