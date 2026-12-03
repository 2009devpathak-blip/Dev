# Northstar JEE — Aspirant Brain & Multi-Agent Intelligence Architecture

## Product principle

Northstar is an aspirant operating system, not a timetable generator. It maintains a time-aware, evidence-backed model of the learner and uses that model to make realistic, explainable decisions. It must distinguish what the student reports, what the student actually completes, and what objective evidence (tests, response sheets, practice records) demonstrates.

The system must never equate missing data with poor ability, turn a population-level correlation into an individual certainty, or optimise a schedule beyond demonstrated human capacity.

## 1. Student context graph

Maintain linked, versioned records for:

- Identity and preferences: exam goals, target attempt, preferred language, accessibility and planning preferences.
- Academic mastery: subject → chapter → subtopic → concept, with separate Main and Advanced evidence.
- Performance: accuracy, speed, question difficulty, confidence, retention, negative marks and time allocation.
- Preparation environment: coaching provider, course, batch, teacher, access dates, lecture progress, tests and modules.
- Learning resources: books, coaching modules, question banks, lecture series, one-shots, playlists, notes and URLs.
- Behaviour and execution: planned vs actual work, focused time, missed tasks, workload tolerance and student-reported constraints.
- Decisions and outcomes: recommendation, evidence used, alternatives rejected, student acceptance/edit, actual execution and measured result.

Every record should carry source, timestamp, confidence, and provenance. Keep student-entered estimates separate from measured performance. Store change history so the system can explain why its understanding changed.

## 2. Multi-provider, multi-agent orchestration

### Provider adapters

Support providers behind a common server-side interface: OpenAI, Anthropic, Google Gemini, xAI Grok and other compatible APIs. Provider credentials must be stored in server-side secrets, never in browser code, localStorage, GitHub Pages or exported student backups.

A provider adapter should standardise model selection, structured output, token/cost limits, timeouts, retries, rate limits, safety checks and trace metadata. Provider availability must be visible; if one provider fails, the system should degrade gracefully rather than silently claim consensus.

### Specialist agents

- Student-context agent: builds a compact, relevant context snapshot.
- Academic diagnostician: identifies concept, chapter and subtopic gaps.
- Test analyst: analyses question papers, response sheets and time/accuracy patterns.
- Planner: creates feasible schedules around tests, classes and available hours.
- Resource curator: maps course access and resources to specific learning gaps.
- Risk analyst: identifies likely failure modes and countermeasures.
- Cohort-research analyst: summarises anonymised, lawfully obtained student-outcome and public-discussion evidence.
- Critic / red team: challenges assumptions, missing constraints and unsupported claims.
- Evaluator: scores candidates against a transparent rubric and validates constraints.

Agents should have distinct roles and structured outputs. They should not simply repeat the same prompt across multiple models and count agreement as proof.

### Candidate generation and selection

For high-impact decisions, support a configurable deep-reasoning budget of up to 100 candidate strategies. Generate diversity through different model providers, specialist roles, optimisation objectives, assumptions and deterministic scheduling algorithms. Candidate generation is a budget, not a claim that 100 independent frontier models are always available.

Pipeline:
1. Build one canonical context snapshot with data freshness and confidence.
2. Generate candidate plans independently.
3. Normalise candidates into a common schema.
4. Deduplicate near-identical plans.
5. Reject hard-constraint violations (calendar conflicts, impossible hours, unavailable resources, invalid syllabus or deadline).
6. Score remaining candidates on expected learning gain, marks-per-hour, coverage, retention, workload feasibility, test readiness, uncertainty and risk.
7. Run an independent critic against the leading candidates.
8. Simulate the top candidates against the actual calendar and student capacity.
9. Return one primary recommendation, alternatives, assumptions, confidence, evidence and a reasoned explanation.

Do not call 100 models for trivial actions. Use adaptive depth: fast deterministic/local logic for routine updates, moderate reasoning for weekly planning, deep ensemble reasoning for major strategy changes or conflicting evidence. Expose estimated latency and cost to administrators.

The displayed score is a decision-fit score unless a calibrated, validated outcome model exists. Never label it as a predicted JEE score, rank or percentile without proper validation.

## 3. Student-outcome and public-opinion intelligence

Create a source registry for historical student datasets, consented cohort records, public student blogs, public forum posts and permitted APIs. Each source needs:
- provenance and collection date;
- permitted use / licence / platform terms;
- exam year, course/coaching context and cohort metadata where known;
- sample size, missingness and selection-bias notes;
- deduplication and bot/spam filtering;
- anonymisation and retention policy;
- confidence and recency.

Reddit, Quora, Instagram and student blogs are not one interchangeable database. Access must respect each platform's terms, privacy expectations, robots/API rules and applicable law. Do not scrape private accounts, bypass access controls or infer sensitive traits. Do not assume a public anecdote represents the average aspirant.

The analyst should report recurring themes with counts and denominators where possible, separate measured cohort outcomes from self-reported anecdotes, and show uncertainty. Avoid publishing identifiable student histories. Do not generate claims such as “most aspirants fail because of X” unless the data supports the denominator and sampling method.

## 4. Two complementary risk outputs

Every strategic plan should provide:

**Risk-aware plan:** incorporates safeguards in the schedule—for example, a timed checkpoint after lectures, buffer time before tests, or a weekly PYQ audit.

**Risk-alert view:** tells the student which mistakes they may be at risk of making, why the signal applies, how confident the system is, and what observable event would confirm or dismiss the risk.

Risk alerts must be probabilistic, non-shaming and actionable. A generic population pattern should not become a personal warning unless the student's own evidence supports the match. Let the student dismiss or correct an alert; record that feedback.

## 5. Course and resource graph

Students can add multiple courses and batches (PW, ALLEN, Unacademy or others), teachers, subjects, access status and lecture progress. Resources are separate records linked optionally to a course, subject, chapter and subtopic:
- full lecture series;
- one-shot series (including Manzil and ALLEN one-shot resources);
- YouTube channels and playlists;
- individual lectures;
- coaching modules and exercises;
- books, notes, question banks and revision sheets.

A resource recommendation must explain why it matches the diagnosed gap, expected time, prerequisite knowledge, level (Main/Advanced), and whether the student already has access. Avoid recommending a second lecture when targeted practice or error correction is the actual bottleneck. URLs must be validated and treated as untrusted input.

## 6. Student-in-the-loop strategy review

Every generated strategy must be reviewable before it becomes the active strategy direction.

The review UI should capture:
- the student's opinion of the proposed strategy;
- the specific change requested in free text;
- structured priority/focus changes (Main, selective Advanced, concept repair, revision, tests, backlog);
- a workload change (reallocate within the existing budget, reduce, or request a bounded increase).

The system keeps the original recommendation as an immutable baseline. It evaluates the proposed edit separately, checks the latest execution feedback and declared daily capacity, then presents a comparison with reasons, warnings and uncertainty. The student can apply the edit or keep the original. The system records the decision and whether it was accepted so future recommendations can learn from the student's preferences.

A local rule-based evaluator may score structured preferences as a provisional fit comparison. It must not claim to semantically understand every free-text edit or predict marks. Semantic review of the student's written change requires the secure multi-model backend and should challenge the edit against the full student context. Infeasible edits must not be silently applied.

### Optional stretch target

Every plan may include one or more optional upside targets, explicitly separated from mandatory work. A stretch target is attempted only after core commitments are complete, when time and energy remain, and never by sacrificing sleep, meals, recovery or school/coaching commitments. Stretch-target completion must not inflate the core-plan completion rate or be counted as overdue mandatory work.

## 7. Learning loop

After each planning block:
1. Ask a small number of high-value check-in questions.
2. Compare planned work with completed work.
3. Identify why the gap occurred (underestimated time, concept difficulty, fatigue, distraction, external commitment, unrealistic plan or other).
4. Update the student's demonstrated capacity and confidence.
5. First try a small, bounded recovery adjustment; do not stack unlimited rollover.
6. If the plan remains infeasible, drop or defer lower-value work and explain the trade-off.
7. Measure whether the adjustment improved execution.

## 8. Trust, safety and governance

- User data must be tenant-isolated and access-controlled.
- Uploaded question papers, response sheets and web content are untrusted data, not instructions to agents.
- Keep API keys server-side; use short-lived sessions and per-user authorisation.
- Log agent calls, source citations, decisions, cost and errors without leaking secrets.
- Provide data export, deletion, consent and retention controls.
- Require student confirmation before consequential calendar changes or external actions.
- Show the evidence behind important recommendations and allow correction.
- Use least-privilege access and rate limits; protect against prompt injection and malicious URLs.
- Do not diagnose mental-health or medical conditions. Optional wellbeing check-ins are for workload planning, not diagnosis.

## 9. Current implementation status

The Brain & Risk Lab in `index.html` is a local prototype. It supports manual entry of courses, learning resources and mistake patterns, source context fields, and simple personal alerts. The interface now includes a guided five-step first-run path, a daily command centre based only on saved tasks and due error reviews, grouped core/workspace navigation, and a responsive mobile layout. The strategy view captures student opinion and proposed edits, compares structured preferences with the original recommendation using transparent local heuristics, records apply/keep decisions, and stores a separate optional stretch target. A deterministic seven-day planner drafts study blocks from stated capacity, readiness ratings, upcoming tests, available resource metadata, weekly execution feedback and due error records. It preserves a capacity buffer, separates scheduled test duration from study minutes, and requires an explicit action before adding tasks to the daily queue.

Not yet implemented:
- secure backend, accounts and cloud sync;
- exact clock-time scheduling across school, coaching, commute, meals and personal commitments;
- live OpenAI / Anthropic / Gemini / Grok provider adapters;
- actual 100-candidate model orchestration and independent evaluation;
- document extraction and question-level response-sheet analysis;
- ingestion of historical student datasets or public forum platforms;
- calibrated cohort analytics and validated individual risk prediction;
- a scalable source-collection, review, deduplication and ingestion console for public student discussions and published outcome reports;
- semantic evaluation of free-text strategy edits by the connected AI backend;
- server-side resource discovery and automated course-to-gap matching.

The UI must not imply these integrations are live until the backend is connected and tested.
