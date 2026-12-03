# Northstar JEE — Preparation Command Centre

Northstar is a static JEE preparation workspace prototype with a device-local student profile, a syllabus-aligned chapter tracker and evidence-led planning tools.

## Current frontend

- **Seven-step first-run profile:** name and academic class, target exam, coaching/batches/teachers, test series, books/modules/digital resources, weekly capacity, and current preparation status.
- **Device-linked guest workspace:** a random browser-local identifier and localStorage profile. No password or IP address is used. Export a backup to move devices. This is not cloud authentication or cross-device sync.
- **63 chapter-level entries:** Physics, Chemistry and Mathematics across Class 11, Class 12 and combined practical-skill topics. Existing chapter ratings, notes and PYQ counts are preserved during migration.
- **Separate Main and Advanced readiness:** ratings remain distinct; JEE Advanced 2027 scope must be updated after IIT Delhi publishes its 2027 syllabus.
- **Daily command centre:** tasks and due error-book reviews that the student has actually entered.
- **Test inventory:** multiple test series, manual tests, date collision warnings and post-mortem records.
- **Strategy review:** 108 rule-based strategy combinations, five finalists, student opinion and structured edit comparison.
- **Seven-day planning draft:** uses chapter ratings, test dates, available resource metadata, weekly execution feedback and due error records; keeps a workload buffer and requires explicit approval before adding tasks to the daily queue.
- **Resource/course map:** books, modules, courses, batches, teachers, playlists, one-shots and free resources.
- **PYQ tracking:** chapter-wise drills and full-paper simulations are separate.
- **Execution feedback:** weekly review, task queue, spaced error retrieval, focus ledger and data-quality audit.

## Syllabus sources

The chapter map is reorganised from the NTA JEE Main 2027 Paper 1 syllabus, with syllabus units split into familiar coaching/NCERT chapter-level records where helpful. It is not an NTA-published chapter checklist.

- [NTA JEE Main 2027 syllabus](https://jeemain.nta.nic.in/document/syllabus-2027/)
- [JEE Advanced 2027 syllabus status](https://jeeadv.ac.in/syllabus.html)
- [JEE Advanced 2026 official syllabus reference](https://jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf)

At the time of this update, the JEE Advanced 2027 syllabus page still says it will be updated shortly. The app labels the Advanced 2026 reference as provisional rather than pretending the 2027 syllabus is confirmed.

## AI document-processing backend

A multi-provider Supabase Edge Function scaffold is committed at `supabase/functions/northstar-ai/index.ts`. It has adapters for OpenAI, Gemini, Anthropic Claude and xAI Grok. It supports PDF/image and CSV/XLSX document extraction paths, calls configured providers in parallel, returns per-model outputs, and requires student confirmation before importing any result.

**It is not deployed or callable yet.** No Supabase project is currently connected. The frontend currently records selected filenames locally; it does not upload or analyse files. Activation requires:
1. A Supabase project.
2. Anonymous Auth (or another authenticated session) for device-first guest use.
3. Deployment of the Edge Function.
4. Provider API keys stored only as Supabase Edge Function secrets.
5. Frontend Supabase URL/publishable-key configuration and an authenticated upload/review flow.

See [Profile and AI backend activation](docs/PROFILE_AND_AI_BACKEND.md). Never put provider keys, Supabase secret keys or service-role keys in browser code.

## Run locally

Open `index.html` in a modern browser. No build step is required for the static prototype.

## Publish with GitHub Pages

In repository Settings, open Pages, choose **Deploy from a branch**, select `main` and `/(root)`, then save. GitHub displays the published URL and deployment status in Pages settings.

## Prototype boundaries

- Strategy generation and the seven-day planner are deterministic local heuristics, not live AI agents or validated score predictors.
- File uploads are not parsed until the secure backend is deployed and connected.
- Profiles are browser-local; there are no accounts, cloud sync or server backups yet.
- AI output is a draft, not ground truth; students must confirm extracted test dates, marks, syllabus and resources.
- Public student anecdotes are qualitative evidence, not cohort statistics.
- Exact calendar scheduling still needs school/coaching/commute availability and student confirmation.

## Production path

1. Activate Supabase Auth, database, storage, strict per-user RLS and backups.
2. Connect device-first anonymous sessions with optional email/OAuth account linking.
3. Deploy and integrate the multi-model document gateway with usage budgets and retention controls.
4. Add secure test-calendar, response-sheet and question-paper extraction workflows.
5. Validate academic rules and planner quality with students and JEE educators.
