# site/ — showcase site for the MRI Workstation

Live: **https://cspergel.github.io/mri-workstation-site/**

A standalone, static, single-page showcase. No build step, no framework, no dependencies.
Open `index.html`, or serve the folder:

```powershell
python -m http.server 8080 --directory site
```

## Deployment

The page is published from a **separate public repo**, `cspergel/mri-workstation-site`, not
from this one. `MRI-APP` is private and holds real patient studies, so GitHub Pages must never
be enabled on it. To publish a change:

```powershell
cd <a clone of cspergel/mri-workstation-site>
# copy the contents of this site/ folder over it, keeping .nojekyll
git add -A; git commit -m "..."; git push
```

Pages rebuilds in about a minute. Commits must use the GitHub noreply address
(`234611709+cspergel@users.noreply.github.com`); the account blocks pushes that expose a
private email.

## What is on the page

Hero with the peel control, then: what happens to the scan, what it looks like, point at
anything, how the read works, screening for pathology with its held-out validation, nothing is
measured once, where the numbers come from, the peeled view, the rest of the study, the
workstation running, and the limits.

## Files

| File | What it is |
| --- | --- |
| `index.html` | the whole page |
| `site.css` | the page's own styles; the Hallmark stamp and its waivers are the first lines |
| `tokens.css` | colour, type, space and motion tokens |
| `base.css` | reset and base element rules |
| `favicon.svg` | copied from `frontend/public/favicon.svg` |
| `images/*.webp` | 11 captures from the app's guided tour |
| `media/tour-30s.mp4` | the 26-second explainer, re-encoded for the web (1280x720, 3.8 MB) |
| `media/peel-film.mp4` | the peeled turntable (720x880, 0.7 MB), the same file published on spergelhealth.ai |

About 5.6 MB in total, nearly all of it the two films. Both carry `preload="none"` and a poster,
so nothing downloads until someone presses play. The page's own play button replaces the native
control bar on the poster; with scripting off the native controls appear instead.

## Design

The site preserves the workstation's own **phosphor console** token system, lifted from
`frontend/src/index.css` lines 5 to 50: ink `#04060a`, one aqua signal `#27d6bd`, amber reserved
for caution, Instrument Sans for text and JetBrains Mono for figures and measurements. If you
change the app's palette, change `tokens.css` to match.

Fonts load from Google Fonts. To self-host, drop the woff2 files in `fonts/`, replace the
`<link>` in `index.html` with `@font-face` rules, and nothing else changes.

## Where the imagery came from

Every picture is a real capture of the running workstation, from `demo videos/screenshots/` and
`demo videos/MRI_Body_Explained_30s_v4.mp4`, all of the **"Alex Demo"** study, which the app
de-identifies itself. No patient name, date of birth, MRN or accession number appears anywhere.
Nothing from the Spergel, Mariya or Milko studies is used, with one exception: `peel-film.mp4`
is the file already published on spergelhealth.ai.

If you swap in a new capture, check it for burned-in text first. Burned-in DICOM headers and
skin-surface 3D renders are the two things that can identify someone after a name is stripped.

## Every figure on the page, and where it comes from

| On the page | Source |
| --- | --- |
| about 190 structures, a hundred muscles | project `README.md`, segmentation ensemble section |
| 19 reference tables | `docs/research/reference-norms.md`, count of `## Table` headings |
| 96 sources tagged (50 full text, 32 abstract, 6 secondary, 8 derived) | same file, `[FT]`/`[ABS]`/`[SEC]`/`[DERIVED]` tags outside the legend |
| 15 values listed as not found | same file, the `## NOT FOUND / NOT VERIFIED` section |
| the six citations in the sources table | same file, the `**Citation:**` lines |
| three-method aneurysm screen, `detection_verify` rules | `docs/research/2026-10-23-aneurysm-detector.md` |
| 11 of 15 at cutoff 0.40, 1.00 false alarms, 95% CI 48 to 89 | same file, the held-out results table (`validation_app.json`) |
| the PyTorch port agreeing to 4e-6 | same file, the Port section |
| the peeled view's liberties | `docs/plans/HANDOFF-peel-film.md` |
| the hip range-of-motion simulation | `backend/joint_sim.py` docstring |
| Siemens 1.5 T whole-body Dixon | `protocol_profile.py`, repeated in the project README |
| model licences | the project README's "Model licences" section |

No number on the page was estimated or rounded. If one changes in the project, change it here.

## Still open

- **Nothing links off-site.** No repository URL, contact address or domain is in the markup,
  because none was given. The nav and footer links all point at sections of this page.
- The tour film's burned-in captions use a condensed display face and a cursive script that
  belong to neither the app nor this page. A re-export in the app's own type would help.
- The strongest addition would be a screen recording of the peel slider being dragged and of a
  lesion being measured by click. The page shows three still states of a control that is better
  in motion.
