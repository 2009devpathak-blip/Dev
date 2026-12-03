# Northstar profiles and AI document processing

## Device-local profile (current frontend)

The first visit opens a seven-step guided profile:
1. Name, class, board and optional city
2. Exam focus, target year/date and optional rank/percentile goal
3. Coaching institute, batch, teachers and courses
4. Test-series providers and test cadence
5. Subject-wise books, modules, teachers and digital resources
6. School/coaching commitments, weekday/weekend capacity and sleep
7. Class 11/12 status, stronger/weaker subjects and main bottleneck

The profile is saved in `localStorage` with a random device identifier. It does not use an IP address as identity and does not send profile data to a server. Browser-local storage is not account authentication: clearing browser data or changing devices can lose access. Export a backup to move the profile. A future cloud version should use Supabase Auth (anonymous sign-in for a frictionless start, with optional email/OAuth account linking) and per-user Row Level Security.

## Chapter master data

The chapter tracker now has 63 syllabus-aligned chapter rows across Physics, Chemistry and Mathematics, with Class 11, Class 12 and combined practical-skill labels. Existing chapter ratings and PYQ counters are preserved by matching old chapter names during migration; unmatched student-created chapters are retained as Custom. The list is based on the NTA JEE Main 2027 Paper 1 syllabus (published 24 October 2026), reorganised into student-friendly chapter names. JEE Advanced 2027 syllabus was still marked “coming soon” when this version was prepared; the Advanced baseline therefore needs a fresh official-source check when IIT Delhi publishes it.

Official references:
- NTA JEE Main 2027 syllabus page: https://jeemain.nta.nic.in/document/syllabus-2027/
- JEE Advanced 2027 syllabus page: https://jeeadv.ac.in/syllabus.html
- JEE Advanced 2026 official syllabus reference: https://jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf

## Multi-model AI document gateway (code scaffold; not deployed)

`supabase/functions/northstar-ai/index.ts` is an authenticated Supabase Edge Function scaffold. It supports document extraction for:
- Test calendars / coaching planners
- Test scorecards and response summaries
- Question papers
- Resource inventories
- Chapter progress / syllabus trackers

Supported inputs: PDF, PNG, JPEG, CSV and XLSX/XLS. Spreadsheet content is extracted server-side before model calls. PDF and image files are sent to multimodal providers where supported.

Provider adapters:
- OpenAI Responses API
- Google Gemini
- Anthropic Claude
- xAI Grok (PDF is skipped; image and text are supported)

The function runs all configured providers in parallel. It returns each model's result and a proposed extraction; it does not silently import any AI output. A student must verify the proposed dates, marks, chapters and test names before the data changes the planner.

### Deployment prerequisites

There is currently no Supabase project connected to this repository/account, so this function is committed as source but is **not deployed or callable yet**. To activate it:
1. Create or connect a Supabase project and enable anonymous sign-in (so guest profiles can get a short-lived authenticated session).
2. Deploy the function with `supabase/config.toml`.
3. Add at least one provider API key as a Supabase Edge Function secret:
   - `OPENAI_API_KEY`
   - `GEMINI_API_KEY`
   - `ANTHROPIC_API_KEY`
   - `XAI_API_KEY`
4. Optional model overrides: `OPENAI_MODEL`, `GEMINI_MODEL`, `ANTHROPIC_MODEL`, `XAI_MODEL`.
5. Set `NORTHSTAR_ALLOWED_ORIGIN` to the published Northstar origin if it differs from the configured default.
6. Configure the frontend with the Supabase project URL and publishable key, implement anonymous Auth/session refresh, and call the Edge Function with the user's bearer token.

Never put provider keys, Supabase secret keys or service-role keys in `index.html`. Only the publishable key belongs in the browser, and only with RLS enabled. The function currently verifies the caller's Supabase user token before processing files.

### Reliability and cost policy

- All configured models are called in parallel for a file; providers not configured are reported as such.
- Each provider response is kept separate for comparison. The first successful provider is only a proposed draft, not a ground-truth answer.
- Human verification is required before importing any extraction.
- File size is limited to 12 MB per request.
- Provider failures are surfaced; the app must not silently claim a document was parsed.
- Do not send student documents to external model providers without clear consent and a privacy notice.
- Production hardening still required: per-user rate limits and usage budgets, audit logs, secure file retention/deletion policy, request idempotency, provider retries/timeouts, schema validation, prompt-injection isolation, virus scanning, and integration tests with real provider credentials.

## What remains to activate

- Supabase project and Auth configuration
- User-owned profile/database schema with strict RLS
- Frontend anonymous session + optional account linking
- Frontend upload-to-function integration and review/import screen
- Provider API keys and usage budget
- End-to-end tests with real PDF, image, CSV and XLSX files
