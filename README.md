# Uday Dandekar — Personal Portfolio Website

A personal developer portfolio website built for the **"Build Yourself: AI-Assisted Personal Portfolio Website"** capstone project at Axiomis Technologies. It showcases Uday Dandekar's projects, work experience, achievements, and technical skills using a zero-build static architecture that pairs semantic HTML5, CSS3, and Vanilla JavaScript with an embedded React component (`components/SkillsList.jsx`), CDN-delivered libraries, and Cloudinary-hosted media.

---

## Live Demo & Repository Links

- **Live Website (GitHub Pages):** [https://bhishma108.github.io/axiomis-fullstack-8w-portfolio/](https://bhishma108.github.io/axiomis-fullstack-8w-portfolio/)
- **GitHub Repository:** [https://github.com/BHISHMA108/Uday_Dandekar_Portfolio](https://github.com/BHISHMA108/Uday_Dandekar_Portfolio)

---

## Key Features

- **Semantic HTML5 Architecture:** Organizes the single-page portfolio in `index.html` using clear landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>`) for Home, About & Achievements, Skills, Projects (*Herbs Magic*, *EfficienSee*, *GyanSetu*), Experience (*Axiomis Technologies*, *Google Student Ambassador*, *Herbs Magic*), and Contact.
- **Dual-Theme CSS Glassmorphism Navbar:** Implements a fixed floating navigation bar (`#nav-elements ul`) in `styles.css` with semi-transparent `rgba` backgrounds, `backdrop-filter` blur, subtle borders, and box shadows that transition between frosted light glass and dark glass (and hide below `600px` to keep mobile screens uncluttered).
- **Responsive CSS Grid & Flexbox Layout:** Arranges Skill, Project, and Experience cards into two columns on desktop and collapses them into one column at `<= 900px`, uses `auto-fit` grids for Achievements and Contact cards, and switches the hero artwork to a mobile-optimized background image on smaller viewports.
- **Cloudinary-Hosted Fonts & Media:** Loads the custom `"Waldenburg"` typeface (`@font-face`), site favicon, and desktop/mobile hero background images directly from **Cloudinary** URLs so the GitHub repository stays lightweight with zero committed media folders.
- **Vanilla JavaScript Interactivity & Lenis Smooth Scroll:** Provides a Light/Dark theme switcher (`#theme-toggle`) and real-time Contact Form validation (`#contact-form`) with a live character counter in `script.js`, paired with **Lenis** smooth anchor scrolling loaded via CDN in `index.html`.
- **Zero-Build Interactive React Component:** Renders `components/SkillsList.jsx` inside `#skills-root` using **React 18**, **ReactDOM 18**, and **Babel Standalone** CDNs, allowing visitors to filter skills across *All*, *Frontend Development*, *Backend Development*, *Database*, *Programming Languages*, and *DevOps & Developer Tools*.

---

## Tech Stack

- **Markup & Structure:** HTML5 (`index.html`)
- **Styling & Layout:** CSS3 (`styles.css` — Glassmorphism `backdrop-filter`, CSS Grid, Flexbox, CSS Variables, Media Queries, `@font-face`)
- **Client-Side Scripting:** Vanilla JavaScript (`script.js`)
- **Smooth Scrolling:** Lenis (`lenis@1.3.30` via unpkg CDN)
- **UI Component (Zero-Build CDN):** React 18 & ReactDOM 18 (UMD production builds via unpkg CDN) + `@babel/standalone` (unpkg CDN) running `components/SkillsList.jsx`
- **Static Assets & Font Hosting:** Cloudinary CDN (custom `.ttf` font, favicon, and hero backgrounds)
- **Version Control & Hosting:** Git and GitHub Pages (direct static hosting from repository root)

---

## Repository Structure

```text
/
├── index.html                  # Single-page portfolio markup, React mount (#skills-root), and CDN scripts
├── styles.css                  # Theme tokens, glassmorphism navbar, Cloudinary @font-face/backgrounds, Grid & Flexbox
├── script.js                   # Light/Dark mode toggle and client-side contact form validation
├── components/
│   └── SkillsList.jsx          # Interactive React skills component with category filter state
└── README.md                   # Project overview, local Live Server setup, and GitHub Pages deployment guide
```

---

## How to Run Locally

No Node.js installation, `npm`, or build step is required to run this project locally.

1. **Clone the repository:**
   Run `git clone https://github.com/BHISHMA108/Uday_Dandekar_Portfolio.git` and move into the folder with `cd Uday_Dandekar_Portfolio`.
2. **Start a local static HTTP server:**
   Open the project folder in VS Code and launch `index.html` using the **Live Server** extension (or any static server such as `python -m http.server`).
3. **Why use a local server instead of opening the file directly?**
   Serving the site over `http://localhost` allows **Babel Standalone** to fetch and compile `./components/SkillsList.jsx` over HTTP cleanly, avoiding browser `file://` CORS restrictions.

---

## Deployment (GitHub Pages)

- The portfolio is deployed directly from the repository root to **GitHub Pages** at [https://bhishma108.github.io/axiomis-fullstack-8w-portfolio/](https://bhishma108.github.io/axiomis-fullstack-8w-portfolio/) as a pure static site with no build pipeline required.
- Relative file paths (`./styles.css`, `script.js`, `./components/SkillsList.jsx`) resolve directly from the repository root, while React 18, ReactDOM 18, Babel Standalone, and Lenis load from `unpkg` CDNs and fonts/images load from Cloudinary URLs.

---

## Documentation & Capstone Deliverables

- [AI Prompt Log](./docs/ai_prompt_log.md) — Chronological 5-stage log documenting goals, prompts, AI guidance, revisions, outcomes, and key learnings (`docs/ai_prompt_log.md`).
- [Code Walkthrough](./docs/code_walkthrough.md) — First-person walkthrough of five core HTML, CSS, JavaScript, and React sections (`docs/code_walkthrough.md`).
- [Project Report](./docs/project_report.md) — Full technical report covering static architecture, Cloudinary asset delivery, CDN-based React/Lenis integration, and GitHub Pages deployment (`docs/project_report.md`).
- [Presentation Slides](./docs/presentation_slides.md) — 10-slide presentation outline with speaker notes (`docs/presentation_slides.md`).

---

## Author / Contact

- **Name:** Uday Dandekar
- **Email:** [uday.dandekar.dev@gmail.com](mailto:uday.dandekar.dev@gmail.com)
- **GitHub:** [https://github.com/BHISHMA108](https://github.com/BHISHMA108)
- **LinkedIn:** [https://www.linkedin.com/in/uday-dandekar/](https://www.linkedin.com/in/uday-dandekar/)
- **LeetCode:** [https://leetcode.com/u/Jai_Shri_Ram_108/](https://leetcode.com/u/Jai_Shri_Ram_108/)
- **HackerRank:** [https://www.hackerrank.com/profile/bhishmadandekar1](https://www.hackerrank.com/profile/bhishmadandekar1)
