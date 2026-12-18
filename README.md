# AI Foundations

**Artificial Intelligence, Explained.** An interactive academic course for Grades 7–9 (after-school CCA) that teaches the history, mathematics and scientific principles behind artificial intelligence. It is intentionally **not** a coding, prompting or “build an app with AI” course.

The site is a static website with no backend, no accounts, no tracking, no API keys and no build step. Everything runs locally in the browser.

## Quick start

ES modules do not load reliably from `file://`, so serve the folder with a tiny local web server:

```powershell
# from the project folder
python -m http.server 8765
# then open http://localhost:8765 in Chrome, Edge, Firefox or Safari
```

Any static server works (`npx serve`, VS Code Live Server, GitHub Pages, etc.).

## Deploying to GitHub Pages

1. Push this folder to a GitHub repository (the `main` branch, repository root).
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Wait for the Pages URL to appear (usually `https://<username>.github.io/<repository>/`).

All asset and link paths are relative, so the site works at a repository subpath as well as at a custom domain. The `.nojekyll` file tells GitHub Pages to serve the files directly without Jekyll processing. No environment variables, secrets or server configuration are needed.

## What is included

| Area | What you get |
|---|---|
| **Home** | Scientific hero visualisation, course introduction, six subject areas, all ten lessons with saved completion progress, Reading/Teaching mode overview |
| **Course** | Learning path, subject-area navigation and ten lesson cards with links to reading, teaching and worksheet views |
| **Lessons 01–10** | Full reading-mode lessons: objectives, essential question, detailed explanations, formula boxes with symbol tables, worked examples, “Try it” checks, historical context, references and a summary |
| **Interactive demonstrations** | Linear regression, gradient descent, artificial neuron, neural network, K-nearest neighbours, self-attention, plus coordinate plane, overfitting, a Q-learning grid world, the full historical timeline and a final-activity planner |
| **Teaching Mode** | Full-screen presentation layout built from the same lesson data, with keyboard navigation, progress indicator, embedded interactive demos, real lesson images with click-to-enlarge lightbox, clickable quiz voting with answer feedback, revealed explanations, fullscreen support and a Teacher panel |
| **Mathematics reference** | 25 topics across algebra, linear algebra, probability & statistics, calculus and optimisation. Every topic has a definition, notation, symbol table, worked example, AI connection and common mistakes, labelled Introductory/Intermediate/Advanced |
| **Formula cards** | 14 formula cards plus a printable formula sheet. Each card states what the formula is about, explains every symbol and works through a quick example |
| **Language switch** | EN ↔ 中文 toggle in the header and Teaching Mode. The interface, lessons, formulas, labs and teaching slides are displayed in Simplified Chinese using a bundled dictionary; the choice is remembered in the browser |
| **AI Timeline** | 25 expandable milestones from 1943 to 2024 with people, discovery, significance, connection to later work, a “Fact vs interpretation” note and a source link |
| **Glossary** | 65 searchable terms with definition, simple explanation, notation, related concepts and related lesson/lab |
| **Printable worksheets** | One worksheet per lesson with working space and an optional teacher answer key on a separate print page |
| **About** | Course rationale, teacher guide with a ten-session plan, keyboard shortcuts, privacy notes, accuracy statement and credits |
| **Learning progress** | Optional completion checkmarks stored only in the browser’s `localStorage`; can be reset from Home or About |
| **Images** | 11 real photographs and diagrams from Wikimedia Commons (public domain or CC BY / BY-SA, credits on each slide and in `assets/images/CREDITS.md`), bundled locally |

## Teaching Mode controls

Open any lesson from the Course page with the **Teach** button, or choose **Teaching Mode** inside a lesson.

| Key | Action |
|---|---|
| `←` / `→` | Previous / next slide |
| `F` | Enter or exit full-screen mode |
| `Esc` | Exit full-screen mode; if not full-screen, close the Teacher panel |
| `R` | Reveal the answer on a quiz slide |
| `T` | Open or close the Teacher panel |

The Teacher panel lets you jump to any slide, open any of the six laboratories directly, switch automatic answer reveal on or off, and switch between Teaching Mode and Reading Mode. When a range slider or select inside a demonstration has focus, the arrow keys adjust that control instead of changing slides; click a heading or the slide background to return to slide navigation.

Interactive extras on Teaching Mode slides: click an image to enlarge it (press `Esc` or click the backdrop to close), and click any answer option on a quiz slide to cast a class vote before revealing the correct answer with `R` or the reveal button.

## Project structure

```text
.
├── index.html                  # App shell: header, footer, KaTeX and module entry
├── .nojekyll                   # Tells GitHub Pages to serve files directly
├── README.md
├── assets/
│   ├── favicon.svg
│   ├── images/                 # Real Wikimedia Commons photos/diagrams + CREDITS.md
│   ├── fonts/                  # Inter, M PLUS Rounded 1c + JetBrains Mono (bundled locally)
│   ├── css/
│   │   ├── styles.css          # Base tokens, reset, shared components, header/footer
│   │   ├── demos.css           # Shared demo styling + every demonstration + timeline + hero figure
│   │   ├── pages.css           # Home, Course, Lesson, Mathematics, Timeline, Lab, Glossary, About, Print
│   │   ├── teaching.css        # Light "Sky Club" Teaching Mode and Teacher panel
│   │   └── anime.css           # "Sky Club" theme layer: cold palette, ink outlines, cel shadows, display font
│   └── js/
│       ├── app.js              # Hash router
│       ├── chrome.js           # Header and mobile navigation
│       ├── i18n.js             # EN ↔ 中文 DOM translator, language persistence and toggle
│       ├── i18n-zh.js          # Bundled English → Simplified Chinese dictionary
│       ├── icons.js            # Inline SVG icon set
│       ├── utils.js            # Formatting, math helpers, KaTeX rendering, storage
│       ├── progress.js         # localStorage lesson completion
│       ├── components/
│       │   └── knowledge-check.js
│       ├── data/
│       │   ├── lessons/        # lesson01.js … lesson10.js + index.js (categories, helpers)
│       │   ├── timeline.js
│       │   ├── glossary.js
│       │   └── mathematics.js  # 25 topics + 14 formula cards
│       ├── demos/
│       │   ├── meta.js         # Titles/descriptions/notes for demos and the six labs
│       │   ├── index.js        # Demo mount registry
│       │   ├── regression.js, gradient-descent.js, neuron.js, network.js, knn.js, attention.js
│       │   ├── coordinate-plane.js, overfitting.js, gridworld.js, timeline-explorer.js, project-planner.js, hero-network.js
│       └── views/
│           ├── home.js, course.js, lesson.js, teaching.js, mathematics.js, timeline.js,
│           └── lab.js, glossary.js, about.js, print.js
└── vendor/
    ├── katex/                  # KaTeX 0.19.1 + fonts (bundled locally)
    └── licenses/               # KaTeX, Inter and JetBrains Mono licence texts
```

## Editing content

All lesson content lives in `assets/js/data/lessons/lessonNN.js`. Each file exports one object with the same shape:

- `title`, `description`, `duration`, `level`, `objectives`, `essentialQuestion`
- `sections`: each has `id`, `title`, `teach` (the short bullets used by Teaching Mode), optional `formula`, optional `image` (`src`, `alt`, `caption`, `credit`, `creditUrl`, `licenseUrl`) and `body` (the full reading-mode HTML)
- `demo`: `{ section, lab }` links a section to a live demonstration
- `knowledgeCheck`: multiple-choice questions with `options`, `answer` (zero-based index) and `explanation`
- `summary`, `furtherReading`, `worksheet` (printable tasks and answer key)

Teaching Mode is generated from this data, so editing a lesson automatically updates both modes.

Use `String.raw` tagged templates (the files alias this as `raw`) whenever text contains LaTeX or HTML with backslashes. Inline maths uses `\( ... \)`; display maths uses `\[ ... \]`. Single-quoted JavaScript strings swallow unknown backslash escapes such as `\(`, so avoid them for any string that contains TeX.

Other data files:

- **Timeline events** — `assets/js/data/timeline.js` (`TIMELINE`, `TIMELINE_ERAS`)
- **Glossary terms** — `assets/js/data/glossary.js` (set `lesson` or `resource` to link an entry)
- **Mathematics reference and formula cards** — `assets/js/data/mathematics.js`
- **Demo metadata and labs** — `assets/js/demos/meta.js`
- **Colour palette / typography tokens** — top of `assets/css/styles.css`

## Technical notes

- **No frameworks, no build step.** Plain HTML, CSS and native ES modules.
- **No runtime third-party requests.** Fonts, KaTeX (JS, CSS and fonts) and all code are self-hosted. The only external links are references in “Further reading”, timeline sources and glossary links, which open in a new tab.
- **No accounts or analytics.** Lesson progress is stored in `localStorage` under `ai-foundations-progress-v1`; nothing leaves the browser. The site uses the light “Sky Club” theme only (legacy theme values are ignored).
- **Maths.** KaTeX renders all formulas. `renderMath(root)` in `utils.js` typesets `\(...\)` and `\[...\]` after each view is inserted.
- **Routing.** Hash routes (`#/lesson/3`, `#/teach/3?slide=8`, `#/print/lesson/3?answers=1`, etc.) work on GitHub Pages without server rewrites.
- **Visual identity — “Sky Club”.** A light-only, Japanese-anime-inspired theme built on cool colours: sky blue, cloud white, icy cyan, cobalt, indigo, lavender and mint, with deep ink-navy outlines, hard cel-style shadows, halftone dots and rounded poster typography (M PLUS Rounded 1c + Inter). No pink/sakura palette and no banana yellow. `anime.css` is the theme layer loaded last; `teaching.css` is written for the matching light projector layout.
- **Accessibility.** Skip link, semantic landmarks, focus-visible outlines, labelled controls, reduced-motion support and keyboard-operable demos (range sliders, buttons, selects, checkboxes). Pointer interactions in the regression and KNN charts have slider/button alternatives for adjusting the same values.
- **Browser support.** Current versions of Chrome, Edge, Firefox and Safari. `color-mix()` is used for a few subtle tints; the layout remains readable in browsers without it.

## Accuracy and sources

Historical events were checked against primary papers, publisher records and reputable reference works (December 2026), and each timeline entry cites a source and separates documented events from common simplifications — for example, the first AI winter being a contested label rather than a single worldwide shutdown, or AlexNet’s headline 15.3% result belonging to an ensemble rather than a single network.

The self-attention explorer, the network laboratory and other demonstrations are explicitly labelled as simplified educational models where they differ from production systems. Every interactive calculation is performed live; no demonstration uses prerecorded animation.

## Licences and credits

- **KaTeX** 0.19.1 — MIT licence. See `vendor/licenses/katex-LICENSE.txt`.
- **Inter** (variable) — SIL Open Font License 1.1. See `vendor/licenses/inter-LICENSE.txt`.
- **JetBrains Mono** (variable) — SIL Open Font License 1.1. See `vendor/licenses/jetbrains-mono-LICENSE.txt`.
- **M PLUS Rounded 1c** (500/700/800/900) — SIL Open Font License 1.1. See `vendor/licenses/m-plus-rounded-1c-LICENSE.txt`.
- Lesson text, diagrams, questions, worksheets and interactive demonstrations were written and built for this course. When reusing or adapting the material, keep the cited source attributions in the “Further reading” and timeline entries.
