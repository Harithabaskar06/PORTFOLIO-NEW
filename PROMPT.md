# Build prompt

Rebuild my portfolio in `C:\Nowsath\portfolio` so its design, colors, layout and interactions match https://nirmalptl.in/ as closely as possible, with my own content. Open the site in the browser and compare against it as you work. The values below were taken from the live site; items marked (approx) were judged by eye, so check them against the site.

## Ground rules

- Write the code yourself. Do not copy the original site's JavaScript or CSS bundle, and do not download its images.
- Do not use Nirmal Patel's name, photo, job history, project screenshots, contact details or social links. All text comes from `src/content.js`.
- I am Nowsath, Frontend Engineer. Where you don't know a fact about me, leave a `[bracketed placeholder]`. Do not invent jobs, numbers, clients or certificates.
- Before changing anything, copy the current `src`, `index.html` and `package.json` into `old-version/`. This folder is not a git repository, so there is no other backup.

## Stack

Keep the existing Vite, React 19 and `react-router` setup. Add only `gsap` (with ScrollTrigger) and `lenis` for smooth scrolling. Use plain CSS with variables. Remove the old `Inspector` feature. Use one component per file in `src/components`, and pages in `src/pages`.

## Design tokens

Font: **Onest** (Google Fonts, 400/500/600/700) for everything. Small date and label text uses a system monospace, uppercase, letter-spaced.

| Token | Light | Dark (`html[data-mode="dark"]`) |
|---|---|---|
| `--background` | `#e8e4e0` | `#1a1818` |
| `--foreground` | `#1a1818` | `#e8e4e0` |
| `--panel` | `#f0ece9` | `#221f1f` |
| `--surface` / `--surface-2` | `#ded8d4` / `#d3cbc8` | `#252121` / `#302a2a` |
| `--line` | `#d5cdca` | `#c4b0b029` |
| `--field` | `#c4b0b01f` | `#c4b0b00f` |
| `--wall` / `--wall-hi` | `#dad4cf` / `#e4dfdb` | `#1f1c1c` / `#262222` |
| `--casing` (door frame) | `#f2efec` | `#3a3434` |
| `--room` (behind door) | `#fbfaf8` | `#050505` |
| `--lamp` | `#fffaf2e6` | `#e8d6d20f` |
| `--chip-bg` / `--chip-line` | `#f2eeeb80` / `#c4b0b073` | `#c4b0b00f` / `#c4b0b029` |
| `--card-bg-1` / `2` / `3` | `#f3efeb` / `#ebe4dc` / `#e3e6e4` | `#242020` / `#2a2422` / `#202426` |
| `--btn-bg` / `--btn-fg` | `#1a1818` / `#e8e4e0` | `#e8e4e0` / `#1a1818` |

Both modes: `--muted #857878`, `--subtle #b5a8a8`, `--accent #6b5c5c`, `--accent-gold #ffb400`.
Light hero gradient: `#eeeae6` to `#e8e4e0` to `#d8cdca`. Dark hero: near `#1a1818`, with a soft light glow behind the portrait.

- Radii: card `2rem`, small card `1.25rem`, control `.875rem`, pill `9999px`.
- Container: max width `88rem`, side gutter `5.5rem` on desktop, about `1.25rem` on mobile.
- Easing: `cubic-bezier(.16,1,.3,1)` soft, `cubic-bezier(.22,1,.36,1)` spring, `cubic-bezier(.2,.8,.2,1)` snap.

| Text | Size | Weight | Letter spacing | Line height |
|---|---|---|---|---|
| Hero h1 | 76px desktop | 600 | -0.02em | 0.98 |
| Doors h2 | 76px desktop | 700 | -0.03em | 0.95 |
| Story h2 | 54.4px desktop | 700 | -0.035em | 0.98 |
| Job title h3 | 34.4px desktop | 600 | -0.02em | 1.08 |
| Footer h2 | 76.8px at 1024 wide, 104px at 1440 | 600 | -0.035em | 0.95 |
| Body | 16 to 17px | 400 | normal | 1.5 to 1.6 |

Scale headings down fluidly with `clamp()` on small screens.

## Shared elements

1. **Intro loader.** Dark full-screen overlay, first visit per session only (`sessionStorage`). Colored strips for the four door names slide in from alternating sides, with my name on a final dark strip. A counter runs 000 to 100 in about 1.25s with a thin progress line (gradient `#6B5C5C`, `#C4B0B0`, `#D6B26E`) and the words "Opening up the work". Then it slides away in about 0.85s. Skip it for reduced motion.
2. **Header.** Fixed and transparent. Left: a frosted rounded chip with inline nav links on wide screens (about 1200px and up), and a "Menu" button below that. Right: a matching chip with "Local time", the live time and the date; hide the date on mobile.
3. **Menu overlay.** Full-screen dark, my first name top left, Close button top right, and large stacked links with small numbers (01, 02, ...). Escape closes it, and focus is trapped and restored.
4. **Pull-cord theme switch.** A braided rope hangs from the top right with a brass cap and wooden bulb-shaped handle. Draw it on canvas with simple rope physics: it sways and can be dragged. Pulling it down past a threshold toggles light and dark, then it springs back. It must also be a real `<button role="switch">` that works by click and keyboard. Save the choice and apply it before first paint.
5. **Buttons.** The primary is a pill with a round badge holding an arrow. The secondary is an outlined pill.
6. **Back-to-top button.** Round, bottom right, with a ring that fills with scroll progress. Appears after the hero.

## Home page

1. **Hero** (full viewport height, large rounded bottom corners, sits above the next section).
   - Left: a small dot and role line, "Hi, I'm Nowsath.", then "I am a" in muted gray.
   - Below that, a **spiral flip notepad**: an off-white card tilted about 1 to 2 degrees in perspective, metal rings along the top, stacked page edges, a hard black offset shadow and a small "01 / 05" counter. Every few seconds the top page flips over in 3D to show the next of five roles. Size the pad so the longest role always fits, including on mobile.
   - Buttons: "Hire me" (opens the form) and "See my work" (scrolls to the doors).
   - Right: my cut-out portrait, standing on the bottom bar. Grayscale in light mode, full color in dark mode. Use `public/me.png` (transparent PNG); until I add it, show a neutral silhouette. A dark frosted "My ability card" pill overlaps it at the lower left.
   - Bottom bar: thin top border with stats, location and experience, and "Scroll to explore ↓".
2. **Doors.** Centered heading "Magic happens behind the doors" above a wall with a skirting board and a soft lamp glow over each of four arched doors. At 1440px each is about 261 x 588, with fully rounded tops.
   - Colors, light / dark: navy `#22304A` / `#1C283E`, plum `#4A3540` / `#3E2C36`, sage `#7A8670` / `#5C6654`, brown `#784A32` / `#5E3824`.
   - Each has a pale frame, vertical grooves, an inset arched panel, a brushed-gold nameplate, and a brass lever and keyhole. Build them in CSS or SVG.
   - Hover or focus: the door swings ajar in 3D, warm light spills out, the other doors fade back, and a panel beside it shows a title, mono tagline and five check-marked bullets. A "Click to enter" pill follows the cursor. For the right-hand doors, show the panel on the left.
   - Click: the door opens fully, the view moves through it, and the matching page loads.
   - Mobile: a horizontal snap carousel with one door centered, its title and tagline above, and dots below.
3. **My story.** Warm off-white section with faint diagonal lines and large faint clock rings. Two columns:
   - Left, sticky: "My story", "Let's go back in time.", a huge four-digit year whose digits roll like an odometer, the date range, and "01 / 04" with a progress bar.
   - Right: a vertical line with a dot that travels as you scroll, and the job entries. The current entry is full strength; the rest are faded.
   - Two large blurred color glows in opposite corners change with each entry (approx: orange, pink, green, blue).
4. **Footer.** Always dark `#1A1818` with rounded top corners. A green dot with "Available for new work", then "Need something built?" in `#E8E4E0` and "Let's make it happen." in `#FFB400`. A short paragraph and both buttons. A small friendly robot stands on the divider line; design an original one in SVG that blinks, follows the cursor and jumps when clicked. Below: Work, Navigate and Status columns, then copyright, social links and "Back to top ↑".

## Ability card

A full-screen black overlay with drifting amber sparks. A gold-framed trading card is revealed by a glowing burning edge that spreads from the bottom-left corner. The front is plum, with my name plate, portrait, four skill rows (ten diamonds and a score) and three small pills (based, works, replies). It tilts with the pointer with a holographic sheen, rotates on drag and flips on click to a back face. Hint text: "Move to tilt · Drag to rotate · Tap to flip". Close button and Escape.

## Hire me form

A modal over a blurred page, also embedded on the Contact page. Five steps with a "1 of 5" progress bar, Back and Next buttons, and validation at each step:

1. What do you need? (radio cards, one per door plus "I have a question about this website")
2. What's your budget for this project? (currency switch, then four ranges)
3. When do you want to start?
4. Who is this for?
5. Last step: how do I reach you? (name, email, optional phone and company site)

Keep options, currencies and prices in `content.js`. Include a honeypot field. Read the endpoint from `VITE_FORM_ENDPOINT`; if it isn't set, open a pre-filled email to my address instead. Never show a success message unless the send worked.

## Other pages

- **Four work pages**, one per door: huge title, intro, then large rounded project cards that stack as you scroll. Each card has a mono eyebrow, title, subtitle, description, tech tags and a "Visit preview" link on the left, and a tilted device mockup on the right. A floating "Back to the doors" pill sits at the bottom left.
- **My story:** large headline, intro, two buttons, the same timeline, a four-item "Working Philosophy" grid, and a certificates section that is hidden when empty.
- **Contact:** large headline and contact details on the left, the form in a rounded card on the right.
- A simple 404 page in the same style.

Door names to start with: Frontend Engineering, Dashboards, Websites, Landing Pages. Keep them easy to change in `content.js`.

## Quality

- Works from 360px to 1920px with no horizontal scroll or clipped text.
- Keyboard accessible, visible focus, correct headings, labelled controls.
- With `prefers-reduced-motion`, use simple fades and no smooth scroll, physics or auto-flipping.
- Animate only transform and opacity where possible, and pause canvas work when it is off screen.
- Clean up every GSAP, Lenis and event listener on unmount.
- Set a title and description for each page.

## Order of work

Build in this order, and check each stage in the browser at 1440, 1024 and 375 wide, in both themes, next to the original:

1. Backup, tokens, fonts, routing, `content.js`
2. Header, menu, footer, theme switch
3. Hero and flip notepad
4. Doors and page transition
5. Story timeline
6. Work, Story and Contact pages, and the form
7. Ability card, loader, robot
8. Responsive, accessibility and performance pass, then `npm run build`

At the end, list every placeholder I still need to fill in and anything that differs from the original.
