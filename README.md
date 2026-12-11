# Brent Bingil | BGB×TECH — Portfolio (Black Style)

Fully editable source files for Brent Bingil's portfolio, rebuilt in a
black-gallery style: pure black background, white ink, Archivo wide titles,
Inter body text, and a particle cloud behind the content that morphs
sphere → ring → grid as you scroll and reacts to the mouse.

This is **original code written for Brent**. It is not a copy of any other
person's website — no other person's name, photo, contact details, projects,
or certificates are included.

Credit line: **Developer by Brent Bingil | BGB×TECH 🇵🇭**

## Files

```
index.html          page content and sections
css/style.css       all styling (responsive, mobile menu, reduced-motion)
js/script.js        intro animation, menu, scroll reveal, particle canvas
assets/brent.jpg    Brent's graduation photo (resized to 900×900 from his original)
assets/logo.svg     BGB×TECH logo mark
assets/favicon.svg  browser tab icon
README.md           this file
```

The ZIP (`BGBxTECH-Portfolio-Black-Style.zip`) contains these files at the
**zip root** — unzip it and `index.html` is right there, ready to deploy.

## Sections

Hero · About · Skills & Services · Selected Work (12 project cards with real
live links where a site is public) · Journey · Services (message for a quote —
no invented prices) · Contact · Footer.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy anywhere

- **Netlify:** drag this folder (or the ZIP) onto Netlify Drop.
- **Vercel:** import the folder/repo — no build settings needed, it's static.
- **GitHub Pages:** push these files to a repo and enable Pages on `main`.

No build step, no dependencies except Google Fonts (Archivo + Inter).
The particle effect is plain canvas 2D — no Three.js/WebGL required, and it
turns itself off for visitors who prefer reduced motion.

## Editing

- Text and projects: edit `index.html`.
- Colours and layout: edit the variables at the top of `css/style.css`.
- Photo: replace `assets/brent.jpg` (keep the same filename).
- Contact links are in the Contact section of `index.html`.

## Honest notes

- This version is **not deployed yet**. Brent's current live portfolio is
  untouched. Deploy this one only when he says so.
- Android apps (Zeroflix, CleanTV Mobile, Live TV) are shown as cards
  without download buttons, since there is no public download link to point to.
- No phone number, CV, certificates, statistics, or prices were invented.


## Deployed version note

The live deployed `index.html` (GitHub Pages / Vercel, repo BGBxTECH/portfolio) embeds Brent's photo as a data URI because the GitHub snapshot push is UTF-8 text only and cannot push the binary `assets/brent.jpg`. The source ZIP keeps `assets/brent.jpg` as a separate file. Design and content are otherwise identical.
