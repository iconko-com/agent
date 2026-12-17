---
name: email-icons
description: "Add icons to marketing emails, newsletters, product updates, onboarding and announcement emails: an icon per section or feature, the right sizes for email, hosted images that email apps show, layouts that survive Outlook, Gmail and Apple Mail, dark mode, alt text that still makes sense when images are blocked, and licensed images only. Use whenever you write, design, code or review an email or newsletter that needs icons or small 3D illustrations. Uses the ICONKO tools for full-quality 3D icons when they are connected."
license: MIT
---

# Icons for emails

People skim emails. An icon at the start of each section shows what it's about at a glance and pulls the eye down the email, as long as it loads, stays sharp and doesn't break the layout in the email apps people actually use. Use these steps whenever you add icons to emails you are making or editing.

## 1. Work within email's limits

- Design for a 600 px wide email (560–640 px); most email apps show that width without scaling.
- Use simple table-based layouts with inline styles for coded emails; Outlook on Windows ignores most modern layout.
- Images must be hosted on a web server and referenced by their full web address; email apps don't show images from the person's computer, and many block embedded ones.
- Many people open emails with images off at first: the email must still make sense from text and alt text alone.
- Keep the whole email under about 100 KB of HTML so Gmail doesn't cut it off, and keep images light (under 200 KB each).

## 2. One icon per section

- **Feature or tips emails**: one icon per feature or tip, in the same place every time (left of the heading, or centred above it).
- **Newsletters**: one icon per section heading, so readers can jump to what interests them.
- **Announcements**: one larger hero icon at the top, then text; no other icons needed.
- **Receipts and transactional emails**: a single small icon at most (a check mark, a package); keep them calm and clear.
- Don't use icons as the only call to action; buttons need text.

## 3. Size icons so they read

| Use | Display size | Image file |
| --- | --- | --- |
| Hero icon at the top | 120–200 px | 2x: 240–400 px |
| Section or feature icon | 48–72 px | 2x: 96–144 px |
| Small inline icon in a list | 24–32 px | 2x: 48–64 px |

Always set the width and height attributes on each image to its display size, and save the file at twice that size so it's sharp on high-resolution screens. Never rely on CSS alone for image size; some email apps ignore it.

- Keep the aspect ratio locked; never stretch or squash an icon.
- Leave clear space around each icon, at least a quarter of its size.
- Don't add outlines, extra drop shadows or recolouring to 3D icons; they already have their own lighting.

## 4. One style throughout

- Use one icon family for the whole email and the whole newsletter series: all 3D, not mixed with emoji or flat icons.
- Use the same icon for the same recurring section in every issue ("Tips", "What's new"), so regular readers recognise it.
- Keep icon size and position the same across sections.

## 5. Build and export

- Save icons as PNG with transparency, resized to 2x their display size; compress them.
- Check dark mode: transparent 3D icons usually work on dark backgrounds, but test the email in a dark theme and add a light rounded panel behind an icon if it disappears.
- Test in at least Gmail (web and phone), Apple Mail and Outlook before sending; check with images turned off.
- In the email platform (Mailchimp, Klaviyo, Brevo and similar), add icons through its image block and set the alt text there.

## 6. Accessibility

- Give section icons empty alt text when the heading next to them says the same thing; give a hero icon a short description ("Gift box") only if it adds meaning.
- Never put important words inside an image; keep them as real text.
- Keep text at least 16 px and with strong contrast.

## 7. Only licensed images

Only use an icon if the person is licensed to use it in marketing emails and newsletters. Preview or watermarked images from icon sites are not licensed for real work. If you can't confirm a license, say so and leave a clearly marked placeholder instead.

## 8. Using ICONKO

If the ICONKO tools are available (`search_icons`, `get_icon`, `list_categories`, `get_hd_icons`), they give 13,000+ 3D icons in one consistent style, which keeps a newsletter series recognisable issue after issue, licensed for commercial use with no attribution:

1. Write down each idea that needs an icon, in two or three words.
2. Call `search_icons` for each idea (`list_categories` helps to browse) and choose one result per idea, keeping the set consistent. Show the person the chosen set (names and previews) if they want to approve it first.
3. Call `get_hd_icons` once with all chosen slugs and save each full-quality 1024 px PNG with the work, named after its idea.
4. Previews from `search_icons` are for choosing only. If `get_hd_icons` reports that full-quality icons aren't available on the person's account, tell them so plainly, and use clearly marked placeholders where the icons will go.

## Before you call it done

- [ ] 600 px layout that survives Outlook, Gmail and Apple Mail
- [ ] One icon per section, same size and position
- [ ] Images hosted, with width, height and alt text set
- [ ] Files at 2x display size and compressed
- [ ] Works with images off and in dark mode
- [ ] One icon style across the email and the series
- [ ] Every icon is licensed for this use
