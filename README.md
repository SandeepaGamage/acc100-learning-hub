# ACC100 Learning Hub – R-Logistics Pty Ltd

An interactive website that teaches Principles of Accounting from zero, built around the
**ACC100 Assessment 2 practice set** (R-Logistics Pty Ltd, October 2025, sole trader, periodic inventory).

It is a static React + Vite site that runs on **GitHub Pages**. It needs no server, no login and no paid hosting.

---

## What is inside

| Section | What it does |
|---|---|
| Dashboard | Lessons done/remaining, quiz accuracy, weakest and strongest topics, flashcards due, tasks understood, study streak, time spent |
| Start Learning | The recommended learning path and what the Foundation / Assignment / Beyond labels mean |
| Accounting Fundamentals | 9 Level 1 lessons (foundation knowledge) |
| Assignment Lessons | 17 Level 2 lessons (what the assignment directly needs) + 7 Level 3 “Beyond” lessons |
| Understand My Assignment | Part A Tasks 1–7 and Part B. Each has sections A–I: original question → plain English → knowledge required → learn first → step-by-step solution → why correct → what could go wrong → test yourself → explain it in your own words |
| Practice & Quizzes | 124 questions in six formats (MCQ, true/false, fill-in, matching, calculation, scenario). Includes mistake review and weak-topic practice |
| Flashcards | 127 cards using spaced repetition (Difficult / Need more practice / Understood) |
| Accounting Simulators | Accounting equation, debit & credit, journal entries, account classification (drag & drop), build the income statement / balance sheet, discount calculator, adjustment generator, scenario explorer, ledger explorer |
| Mock Examination | 25 random questions (8 easy, 10 intermediate, 7 hard) with topic-by-topic results |
| YouTube Learning Guide | Verified YouTube videos in viewing order, plus labelled search links. The same guide is downloadable as PDF and Markdown |
| Glossary | 87 terms, each in plain English with the formal definition. Terms are clickable inside lessons |
| My Progress | Lesson checklist, topic accuracy, exam history, and export / import / reset of progress |

### Accuracy

All assignment figures come from one calculation engine, `src/data/assignment.js`. The ledgers, trial balances,
worksheet, statements and closing entries are all calculated from the journal entries, so no two pages can disagree.
`npm run verify` checks the engine against the submitted Excel workbook:

* Unadjusted TB $408,740 · Adjusted TB $436,760 · Post-closing TB $320,586.67
* Net sales $110,100 · Cost of sales $93,880 · Gross profit $16,220 · Net loss ($3,053.33)
* Assets $320,286.67 = Liabilities $113,340 + Equity $206,946.67

It also checks that every journal balances, that every temporary account is zero after closing, and that the
alternative scenarios still balance. The judgement calls in the original assignment (closing inventory $0,
salary accrual, insurance adjustment, no GST, and others) are explained on the site, each with the figures
it would produce if it were changed.

### Progress storage

Progress is saved in the browser’s **localStorage**. It survives refreshes and closing the tab. It is **not**
synced between devices or browsers. You can move it with *My Progress → Export / Import*.

The storage layer is in `src/lib/storage.js`. To add a database later (e.g. Supabase or Firebase), write an
adapter with `load()`, `save(state)` and `clear()` and pass it to `<ProgressProvider adapter={...}>` in
`src/main.jsx`. Nothing else needs to change.

---

## Run it on your computer

Requirements: [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev        # open the printed http://localhost:5173 address
npm run verify     # accounting + content checks
npm run build      # production build in dist/
npm run preview    # serve the production build locally
```

Optional end-to-end browser test (needs Python + Playwright):

```bash
npm run build && npx vite preview --port 4173 &
python3 scripts/e2e_test.py http://localhost:4173/
```

## Deploy to GitHub Pages

The repo includes `.github/workflows/deploy.yml`. On every push to `main` it builds the site and publishes it.

1. Create a repository on GitHub, or use an existing one such as `acc100-study`.
2. Upload this project to it. Either:
   ```bash
   git init
   git add .
   git commit -m "ACC100 learning hub"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
   or, on GitHub.com, use **Add file → Upload files** and drag in every file and folder **except** `node_modules` and `dist`.
3. On GitHub, open **Settings → Pages**. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Open the **Actions** tab and wait for “Deploy to GitHub Pages” to go green (about 1–2 minutes).
5. The site is at `https://<your-username>.github.io/<repo-name>/`.

No configuration changes are needed, for two reasons:

* `vite.config.js` uses `base: './'`, so asset paths work under any repository name.
* The app uses **hash routing** (`#/lesson/...`). Refreshing or sharing a deep link never gives a 404 on GitHub Pages.

## Updating content

| To change… | Edit |
|---|---|
| Lessons | `src/data/lessons/*.js` (text markup: `**bold**`, `[[glossaryId]]`, `- bullet`) |
| Assignment walkthrough | `src/data/walkthrough.js` |
| Questions | `check` arrays in each lesson, plus `BANK` in `src/data/practice.js` |
| Flashcards | `src/data/flashcards.js` (glossary terms become cards automatically) |
| YouTube guide | `src/data/youtube.js`. Then rebuild the PDF/Markdown with `scripts/make_youtube_guide.py` (instructions at the top of that file) |

Run `npm run verify` after any change.

## Project structure

```
src/
  data/        assignment engine, lessons, glossary, practice bank, flashcards, walkthrough, YouTube list
  lib/         progress context, storage adapter, spaced-repetition logic
  components/  quiz engine, journal/ledger/statement views, diagrams, interactive widgets
  pages/       one file per section
public/        YouTube guide PDF + Markdown (served as downloads)
scripts/       verification, content checks, PDF generator, browser test
```
