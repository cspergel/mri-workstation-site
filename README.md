# site/ — showcase site for the MRI Workstation

A standalone, static, single-page showcase. No build step, no framework, no dependencies.
Open `index.html` in a browser, or serve the folder:

```powershell
python -m http.server 8080 --directory site
```

## Files

| File | What it is |
| --- | --- |
| `index.html` | the whole page |
| `site.css` | the page's own styles; the Hallmark stamp and its waivers are the first lines |
| `tokens.css` | colour, type, space and motion tokens |
| `base.css` | reset and base element rules |
| `favicon.svg` | copied from `frontend/public/favicon.svg` |
| `images/*.webp` | 12 captures from the app's guided tour |
| `media/tour-30s.mp4` | the 26-second explainer, re-encoded for the web (1280x720, 3.8 MB) |
| `media/tour-poster.webp` | its poster frame |

Total weight is about 5.5 MB, nearly all of it the video, which has `preload="none"` so it
only downloads if someone presses play.

## Design

The site does not use a generic template palette. It preserves the workstation's own
**phosphor console** token system, lifted from `frontend/src/index.css` lines 5 to 50:
ink `#04060a`, one aqua signal `#27d6bd`, amber reserved for caution, Instrument Sans for
text and JetBrains Mono for figures and measurements. If you change the app's palette,
change `tokens.css` to match and the site stays in step with the product.

Fonts load from Google Fonts. To self-host instead, drop the woff2 files in `fonts/`,
replace the `<link>` in `index.html` with `@font-face` rules, and nothing else changes.

## Where the imagery came from

Every picture is a real capture of the running workstation, taken from
`demo videos/screenshots/` and `demo videos/MRI_Body_Explained_30s_v4.mp4`. All of them are
of the **"Alex Demo"** study, which is already de-identified in the app itself, so no patient
name, date of birth, MRN or accession number appears anywhere on the site. Nothing from the
Spergel, Mariya or Milko studies is used.

If you swap in a different capture, check it for burned-in text before publishing. A
skin-surface 3D render and burned-in DICOM headers are the two things that can identify
someone even after the name is stripped.

## Every figure on the page, and where it comes from

| On the page | Source |
| --- | --- |
| about 190 structures, a hundred muscles | `README.md`, the segmentation ensemble section |
| 19 reference tables | `docs/research/reference-norms.md`, count of `## Table` headings |
| 96 sources tagged (50 full text, 32 abstract, 6 secondary, 8 derived) | same file, count of `[FT]`, `[ABS]`, `[SEC]`, `[DERIVED]` tags outside the legend |
| 15 values listed as not found | same file, the `## NOT FOUND / NOT VERIFIED` section |
| the six citations in the sources table | same file, the `**Citation:**` lines |
| Siemens 1.5 T whole-body Dixon | `protocol_profile.py`, repeated in the project README |
| model licences | the project README's "Model licences" section |

No number on the site was estimated or rounded up. If you change one of these in the project,
change it here too.

## Slots to fill

- **Nothing is linked off-site.** There is no repository URL, contact address or domain in the
  markup, because none was given. The nav and footer links all point at sections of this page.
  Add real destinations when there are some.
- **The `<title>` is just "MRI Workstation."** If the site gets a domain, consider a title that
  says what it is for search results.
- There is no analytics, no cookie banner and no third-party script beyond the font stylesheet.

## The one thing that would most improve the page

A short screen recording of the peel slider actually being dragged, and of a lesion being
measured by click. The page currently shows three still states of the peel and switches
between them; the real control is better than any still of it.
