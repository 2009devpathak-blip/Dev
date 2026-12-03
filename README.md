# Northstar JEE — Preparation Command Centre

Northstar is a no-build, static web-app prototype for JEE aspirants. It is designed as an evidence-led preparation workspace—not simply a timetable or a rank predictor.

## What's in the current prototype

- **Guided first-run setup:** choose exam focus, planning date, realistic daily study capacity and objective; follow a five-step setup path.
- **Daily command centre:** see only tasks and spaced-error reviews that have actually been entered and are due.
- **Chapter command:** separate JEE Main and Advanced readiness ratings, with anchored definitions and a visible distinction between unknown and weak.
- **Test inventory:** multiple test-series records, manual test entry, date collision warnings and completed-test post-mortem.
- **Strategy review:** rank 108 rule-based strategy combinations, shortlist five, record the student's opinion and compare structured edits against the original.
- **Seven-day planning draft:** create a seven-day plan from the available chapter, test, resource, error and capacity evidence; preserve a workload buffer; explicitly choose whether to add the plan to the daily task queue.
- **PYQ tracking:** chapter-wise drills and full previous-year paper simulations remain separate records.
- **Resource and course map:** record books, modules, courses, batches, lectures, one-shots and playlists that the student actually has access to.
- **Execution feedback:** weekly review, task queue, spaced error retrieval, focus ledger and a data-quality audit.
- **Aspirant intelligence layer:** store source-linked personal mistake patterns and qualitative public/community evidence separately.

## Run locally

Open `index.html` in a modern browser. No build step or package installation is required.

## Publish with GitHub Pages

In repository Settings, open Pages, choose **Deploy from a branch**, select `main` and `/(root)`, then save. GitHub displays the published URL and the current deployment status in the Pages settings.

## Important prototype boundaries

1. **No live AI provider is connected.** The strategy shortlist and seven-day planner are local deterministic/rule-based logic. The 108 candidates are combinations, not 108 independent AI agents.
2. **No model credentials belong in the browser.** OpenAI, Anthropic, Gemini, Grok or other providers require secure server-side adapters, access control, budgets and logging.
3. **No document extraction is active.** Planner, question-paper and response-sheet uploads are currently represented by filenames only. They are not read or analysed.
4. **Data is browser-local.** There are no accounts, cloud database, cross-device sync or server backup. Use Export backup regularly and keep the file private.
5. **The weekly planner is a draft, not an exact calendar.** It creates dated study blocks from entered evidence. It does not know a student's exact school, coaching, commute or meal timetable unless those obligations are reflected in declared available hours and test records.
6. **No rank or percentile prediction is validated.** Readiness anchors and strategy fit scores are transparent heuristics, not calibrated predictions of JEE marks, rank or percentile.
7. **Public anecdotes are not cohort statistics.** Imported qualitative records must not be represented as prevalence or outcomes without representative data, a denominator and a documented method.

## Recommended production path

- **Stage 1 — Product validation:** collect feedback from students across different coaching providers and stages; validate onboarding, daily queue, test analysis and strategy-review workflows.
- **Stage 2 — Secure data layer:** authentication, per-user database records, private file storage, backups, data export/deletion, consent and tenant isolation.
- **Stage 3 — Document intelligence:** secure extraction of test calendars, response sheets and question papers, with student verification before saving extracted records.
- **Stage 4 — AI orchestration:** server-side provider adapters, specialist agents, structured outputs, candidate deduplication, adversarial critique, source provenance, cost limits and fallbacks.
- **Stage 5 — Validation:** independent JEE academic review, usability research, reliability tests and outcome calibration before making predictive claims.

## Core data principles

- Store Main and Advanced chapter readiness separately.
- Keep chapter-wise PYQ drills separate from full-paper attempts.
- Preserve the original strategy recommendation when a student proposes an edit.
- Keep stretch goals optional; never count them as mandatory work or trade away sleep and recovery.
- Distinguish self-reported estimates, measured performance, community anecdotes and validated cohort data.
