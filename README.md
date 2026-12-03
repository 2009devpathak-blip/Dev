# Northstar JEE — Preparation Intelligence

A no-build static web app prototype for JEE aspirants. Open index.html in a browser, or enable GitHub Pages for the repository.

## Included

- Chapter command: separate 1–10 JEE Main and JEE Advanced readiness scores with behavioural anchors. Unrated is not treated as level 1.
- Test inventory: multiple planner file selection plus manual test entry and a unified calendar. This prototype records filenames; it does not extract PDF/image/Excel contents.
- Resource inventory: curated common JEE books and coaching resources, plus custom entries.
- Two separate PYQ lanes: chapter-wise PYQ drills and full previous-year papers are stored and displayed independently.
- Strategy engine: five-part default preparation sequence, adjustable deadline, hours and objective.
- Local persistence: browser localStorage and JSON backup export.

## Run locally

Open index.html in a modern browser. No build step or package installation is required.

## Publish with GitHub Pages

In repository Settings, open Pages, choose Deploy from a branch, select main and /(root), then save. GitHub will show the published URL in the Pages settings.

## Prototype boundaries

1. No live AI call is active. The app is designed for an AI context handoff after the secure backend is added. Never put model credentials in browser JavaScript.
2. Planner parsing is not active. Selected files are recorded by filename and size only. Add test details manually in this version.
3. Data is browser-local. No accounts, cross-device sync or cloud database are configured.
4. Readiness anchors are practical self-assessment heuristics, not validated predictors of marks, percentile or rank.
5. Chapter-wise PYQs and full-paper previous-year attempts are separate records and must remain separate in analytics and planning.

## Suggested production architecture

- Frontend: this static interface or a React/Next.js app.
- Auth and database: Supabase or another managed database with per-user access controls.
- File pipeline: private storage, document extraction/OCR, structured schedule extraction, then user confirmation.
- AI: server-side orchestration using the user's structured preparation profile; ask concise multiple-choice follow-ups with an Other option.
- Planning engine: deterministic constraints for exam date, study hours, test commitments and phase allocations; AI explains recommendations but does not silently overwrite the plan.

## Data model principles

- chapter_readiness: separate main_score and advanced_score, evidence notes and review date.
- chapter_pyq_drills: chapter, exam track, year range, attempted, correct, timing mode and reattempt status.
- full_papers: paper identity, exam, date, score, accuracy and simulation mode.
- test_series / tests: multiple series, source metadata, date, pattern, coverage and priority.
- resources: ownership/access status, subject, source type and completion status.
