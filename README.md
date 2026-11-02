# personal site

Plain HTML/CSS/JS, no build step. Push this folder to GitHub, import it in Vercel, and pick **Other** as the framework (no build command, output dir = root).

## Edit checklist
- `js/main.js` → `LINKS` at the top (GitHub, LinkedIn, Instagram, X, resume)
- `assets/files/resume.pdf` → add your resume

## Adding a project
Copy an `<article class="project">` block in `projects.html`. Each thumbnail is a `<button data-src="...">`; the first one is the image slice shown when the row is collapsed. Add `data-type="video"` for clips and `data-light` for white-background images.

## Corner art
Any `<figure class="corner" data-ascii="...">`:
- `gear` — 3D ASCII cog, rendered from math
- `spin` / `sway` + `data-src="endurance"` — turns an image from `js/ascii-src.js` into ASCII
