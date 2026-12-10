# Brent Bingil | BGB×TECH — Portfolio

Complete redesign of the old portfolio template into a premium, modern,
fully responsive personal portfolio for **Brent Bingil | BGB×TECH**.

## What changed

The uploaded ZIP was not Brent's site — it was a template portfolio for
Akshay Kumar Talanki (KL University, akshaytalanki.netlify.app), with his
name, photos, email, phone and CV. None of that personal content was
reused. Only the *section idea* (Home / About / Skills / Contact) was
kept; everything else was rebuilt from scratch around Brent's real work.

## Stack

- HTML5, CSS3, JavaScript — no frameworks, no build step
- Dark-first BGB×TECH identity (deep navy `#04081a`, emerald `#22d3a5`,
  blue `#4f8cff`, violet `#b07cff`), with a light theme toggle
- Sora + Inter via Google Fonts, system-font fallback

## Sections

Hero · About · Skills · Projects (filterable) · Experience · Services · Contact

Projects link to real, live work: Zeroflix, CleanTV, MovieBox
(`moviebox-bgb.vercel.app`), Live TV app, BGBVIDZ, KissKH, KCFE, HR
Management System, BGB×TECH APK Protect bot, plus SignTyper, E-Voting,
Cookies Vault, RIDH, DarkGPT and Software Manager.

## Features

- Fully responsive (desktop / tablet / mobile, mobile menu)
- Dark / light theme, saved in `localStorage`
- Scroll-spy nav, reveal-on-scroll, animated stat counters
- Project filters (Android / Web / Bots & Tools / Enterprise)
- Contact form that composes a `mailto:` to bgbxtech@gmail.com —
  nothing is stored on the site, and no other person's form endpoint
  (e.g. the old Formspree ID) is used
- Copy-email button, back-to-top, skip link, focus states,
  `prefers-reduced-motion` support, semantic HTML, SEO meta + JSON-LD

## Honest limits

- Brent's graduation photo (sent 2026-12-10) is embedded in `index.html`
  as a data URI, optimized to 800px / ~40 KB — the GitHub tool cannot
  upload binary image files, so the photo lives in the HTML itself
  rather than as a separate file. The original is kept at
  `workspace/user/files/1000304981_1_vcup.jpg`.
- No CV exists for Brent, so there is no Download CV button.
- Skill levels are qualitative (Advanced / Strong), not invented
  percentages. Stats are real: 16+ shipped builds, 6,195 Live TV
  channels, 500k+ browsable titles, 2 live Telegram bots.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

## Deploy

Static site — deploy the folder as-is to Vercel or Cloudflare Pages.
`vercel.json` sets clean URLs and security headers.
