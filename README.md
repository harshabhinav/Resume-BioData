# Resume &amp; Bio-Data Website — Harsh Abhinav

Web Technology, Assignment 1 (5 marks). A static multi-page site built with plain HTML5, CSS3, jQuery 3.7 and vanilla JavaScript. No frameworks, no build step — open `index.html` and it works.

**Live site:** https://harshabhinav.github.io/Resume-BioData/

## Pages

| File             | What it is |
|------------------|------------|
| `index.html`     | Home — hero, profile card, bento quick-facts, explore links |
| `resume.html`    | Resume as real semantic HTML + PDF download + print view |
| `biodata.html`   | Bio-Data with tabs, declaration block, print view |
| `contact.html`   | Contact details, validated message form (demo), FAQ accordion |
| `projects.html`  | Project grid with category filter and detail modal |
| `css/style.css`  | Shared stylesheet, CSS variables for light/dark theme |
| `js/main.js`     | Shared jQuery + vanilla JS behaviours |
| `assets/`        | `photo.jpg`, `resume.pdf` (downloadable) |

## Interactive components (viva checklist)

| # | Component | Where | Tech |
|---|---|---|---|
| 1 | Mobile menu toggle | all | jQuery |
| 2 | Light/dark theme with `localStorage` | all | vanilla JS |
| 3 | Typed-text role rotator | Home | vanilla JS |
| 4 | Count-up numbers | Home | jQuery `animate` |
| 5 | Scroll-reveal (IntersectionObserver) | all | vanilla JS |
| 6 | Active-page link highlight | all | jQuery |
| 7 | Scroll-spy section menu | Resume | jQuery |
| 8 | Tabs | Bio-Data | jQuery |
| 9 | Print buttons + print CSS | Resume, Bio-Data | vanilla JS |
| 10 | Auto-filled declaration date | Bio-Data | vanilla JS |
| 11 | Form validation + inline errors | Contact | jQuery |
| 12 | Live character counter | Contact | jQuery |
| 13 | Accordion (`slideToggle`) | Contact | jQuery |
| 14 | Toast notification | Contact | jQuery |
| 15 | Modal dialog (Esc + backdrop close) | Projects | jQuery |
| 16 | CSS tooltips (`data-tip`) | icon buttons | CSS |
| 17 | Back-to-top (`animate scrollTop`) | all | jQuery |
| 18 | Category filter | Projects | jQuery |

## How to run locally

Open `index.html` in a browser by double-clicking. That's it. (Google Fonts and jQuery load from their CDNs over the internet.)

## How to host (cloud)

Pick any one:

1. **GitHub Pages** — *Settings → Pages → Deploy from a branch → `main` / `(root)` → Save*.
2. **Netlify Drop** — https://app.netlify.com/drop → drag the whole folder.
3. **Vercel** — https://vercel.com/new → import the repo → deploy with default settings.

## Items still to fill in (student)

- [ ] Bio-Data personal fields: date of birth, gender, father's name, mother's name, full permanent &amp; present address, full mobile number.
- [ ] Class X and Class XII percentages.
- [ ] Hobbies and strengths.
- [ ] Optional: any other spoken language.

Every pending field is already rendered as an obvious dashed-italic placeholder (`.ph`) on the live page, so nothing is hidden.
