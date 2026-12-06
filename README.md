# 3DMRI.me

Live: **https://cspergel.github.io/mri-workstation-site/**

A standalone, static, single-page showcase for Tissueframe, the whole-body MRI workstation. No build step, no framework, no dependencies.
Open `index.html`, or serve the folder:

```powershell
python -m http.server 8080
```

## Working copy and deployment

Make site edits in this public repo clone. GitHub Pages serves the root of its `main` branch.
The private MRI-APP repo contains patient studies and stays separate.

Set the commit email in this clone before committing:

```powershell
git config user.email 234611709+cspergel@users.noreply.github.com
```

Push to `main` to publish. Pages usually rebuilds in about a minute.

## Page structure

The anatomy stage shows a Dixon reconstruction and measured muscle volumes from the
same scan. The body composition section highlights fat-free mass, fat and muscle estimates,
and visceral fat. The demo gallery leads into the workflow, the aneurysm screening evaluation,
population references, model provenance, longitudinal comparison, the video tour and limits.
Reference tables and project credits open on demand.

## Files

| File | What it is |
| --- | --- |
| `index.html` | the whole page |
| `site.js` | gallery tabs and on-demand rotation playback |
| `site.css` | the page's own styles; the Hallmark stamp and its waivers are the first lines |
| `tokens.css` | colour, type, space and motion tokens |
| `base.css` | reset and base element rules |
| `favicon.svg` | copied from `frontend/public/favicon.svg` |
| `images/*.webp` | public demonstration captures from the workstation |
| `media/tour-30s.mp4` | the 26-second explainer, re-encoded for the web (1280x720, 3.8 MB) |
| `media/peel-film.mp4` | the peeled turntable (720x880, 0.7 MB), the same file published on spergelhealth.ai |

Both videos use posters and wait for a play action. With JavaScript off, the anatomy poster,
each of the four main gallery views, and the tour's native video controls are available.

## Design

The dark anatomy stage and pale reading surface use Instrument Serif for headings,
Instrument Sans for body copy and JetBrains Mono for measurements. The files load
the fonts from Google Fonts with system fallbacks.

Run the Hallmark lint from the repo root:

```powershell
node "$env:USERPROFILE/.claude/skills/hallmark/scripts/sloplint.mjs" index.html site.css --genre atmospheric
```

## Where the imagery came from

Every picture is a real capture of the running workstation, from `demo videos/screenshots/` and
`demo videos/MRI_Body_Explained_30s_v4.mp4`, all of the **"Alex Demo"** study, which the app
de-identifies itself. No patient name, date of birth, MRN or accession number appears anywhere.
Nothing from the Spergel, Mariya or Milko studies is used, with one exception: `peel-film.mp4`
is the file already published on spergelhealth.ai.

The main muscle view is cropped from the Alex Demo walkthrough (60-second v3, 0:05).
The axial Dixon detail is cropped from the outlined MRI capture (20_workstation_outlines.png).
The abdominal-wall close-up is cropped from the shorter workstation tour at about 0:03.

If you swap in a new capture, check it for burned-in text first. Burned-in DICOM headers and
skin-surface 3D renders are the two things that can identify someone after a name is stripped.

## Every figure on the page, and where it comes from

| On the page | Source |
| --- | --- |
| about 190 structures, a hundred muscles | project `README.md`, segmentation ensemble section |
| 13.4% body fat, 69.1 kg fat-free mass, 40.1 kg skeletal muscle, 1.1 L visceral fat | Alex Demo workstation overview (20_workstation_outlines.png) |
| 19 reference tables | `docs/research/reference-norms.md`, count of `## Table` headings |
| 96 sources tagged (50 full text, 32 abstract, 6 secondary, 8 derived) | same file, `[FT]`/`[ABS]`/`[SEC]`/`[DERIVED]` tags outside the legend |
| 15 values listed as not found | same file, the `## NOT FOUND / NOT VERIFIED` section |
| the six citations in the sources table | same file, the `**Citation:**` lines |
| aneurysm screen, `detection_verify` rules | `docs/research/2026-10-23-aneurysm-detector.md` |
| 11 of 15 at cutoff 0.40, 1.00 false alarms, 95% CI 48 to 89 | same file, the held-out results table (`validation_app.json`) |
| the PyTorch port agreeing to 4e-6 | same file, the Port section |
| the peeled view's liberties | `docs/plans/HANDOFF-peel-film.md` |
| the hip range-of-motion simulation | `backend/joint_sim.py` docstring |
| Siemens 1.5 T whole-body Dixon | `protocol_profile.py`, repeated in the project README |
| model licences | the project README's "Model licences" section |

When an underlying result changes, update the figure here too.
