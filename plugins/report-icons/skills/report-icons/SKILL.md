---
name: report-icons
description: "Add icons to reports, one-pagers, case studies, annual reports, white papers, proposals and infographics: an icon per section or key figure, statistic callouts, process and timeline graphics, sizes for print and screen, one style across the document, PDF and Word exports that stay sharp, alt text, and licensed images only. Use whenever you write, lay out or review a document or infographic that needs icons or small 3D illustrations. Uses the ICONKO tools for full-quality 3D icons when they are connected."
license: MIT
---

# Icons for reports

Busy readers skim a report for its numbers and headings. An icon beside each key figure or section makes the structure visible at a glance and makes the numbers memorable, as long as the icons stay few, consistent and sharp in print. Use these steps whenever you add icons to reports you are making or editing.

## 1. Know the page

| Format | Page | Notes |
| --- | --- | --- |
| One-pager, case study | A4 (210 × 297 mm) or US Letter | Decide which one the readers use. |
| Report or white paper | A4 or Letter, portrait | Icons for sections and key figures only. |
| Infographic | 800–1200 px wide, any height | For the web; long scroll is fine. |
| Infographic for print | A3 or A2 poster | Print at 300 dpi. |
| Slide-style report | 16:9 | Treat it like a deck. |

Leave generous margins (at least 15 mm in print) and keep icons out of the bleed area.

## 2. Icons for structure and numbers

- **Key figures**: one icon per statistic callout ("72% faster" with a rocket). Three to six callouts per page at most.
- **Sections**: an icon beside each main section heading; none on subsections.
- **Processes and timelines**: one icon per step, connected by a simple line or arrow.
- **Case studies**: icons for challenge, solution and results, used the same way in every case study.
- Use icons to show what a number is about, never as decoration on body text.

## 3. Size icons so they read

| Use | Print (on A4 or Letter) | Screen (800–1200 px wide) |
| --- | --- | --- |
| Hero icon on a cover or title | 40–60 mm | 200–320 px |
| Statistic callout | 15–25 mm | 80–120 px |
| Section heading icon | 8–12 mm | 40–56 px |
| Process step | 15–20 mm | 64–96 px |

For print, the image needs about 120 px per centimetre at its printed size (300 dpi): a 20 mm icon needs about 240 px; a 1024 px icon covers up to about 85 mm.

- Keep the aspect ratio locked; never stretch or squash an icon.
- Leave clear space around each icon, at least a quarter of its size.
- Don't add outlines, extra drop shadows or recolouring to 3D icons; they already have their own lighting.

## 4. One style throughout

- One icon family for the whole document: all 3D, not mixed with clip art, flat icons or emoji.
- Same icon for the same idea throughout (every mention of "cost" uses the same coin icon).
- Keep callout layouts identical: icon, big number, short label, in the same order every time.
- Use the brand's colours for backgrounds and figures; let the icons keep their own colours.

## 5. Build and export

- Place icons as PNG with transparency at full quality; never scale a small file up.
- Export PDFs with images at full resolution (turn off image downsampling, or set it to at least 300 dpi for print).
- Word and Google Docs: insert icons in line with text or as fixed-position images; set exact sizes so they don't drift when text changes.
- HTML infographics: set width and height on each image and export the final graphic at 2x for sharpness.
- Keep the source file and the icon folder together so the report can be updated next year.

## 6. Accessibility

- Give statistic icons empty alt text when the number and label say everything; describe icons that add meaning.
- Tag PDFs for accessibility where the tool allows (headings, reading order, alt text).
- Keep numbers and labels as real text, never inside the image.

## 7. Only licensed images

Only use an icon if the person is licensed to use it in reports, documents and infographics, including client work. Preview or watermarked images from icon sites are not licensed for real work. If you can't confirm a license, say so and leave a clearly marked placeholder instead.

## 8. Using ICONKO

If the ICONKO tools are available (`search_icons`, `get_icon`, `list_categories`, `get_hd_icons`), they give 13,000+ 3D icons in one consistent style, with business, finance, data and industry categories, licensed for commercial use with no attribution:

1. Write down each idea that needs an icon, in two or three words.
2. Call `search_icons` for each idea (`list_categories` helps to browse) and choose one result per idea, keeping the set consistent. Show the person the chosen set (names and previews) if they want to approve it first.
3. Call `get_hd_icons` once with all chosen slugs and save each full-quality 1024 px PNG with the work, named after its idea.
4. Previews from `search_icons` are for choosing only. If `get_hd_icons` reports that full-quality icons aren't available on the person's account, tell them so plainly, and use clearly marked placeholders where the icons will go.

## Before you call it done

- [ ] Icons only for sections, key figures and steps
- [ ] Same icon for the same idea throughout
- [ ] Callouts laid out the same way every time
- [ ] Image resolution enough for the printed size
- [ ] PDF exported without downsampling
- [ ] Numbers and labels as real text; alt text set
- [ ] Every icon is licensed for this use
