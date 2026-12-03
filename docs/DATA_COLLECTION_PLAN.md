# Northstar JEE — Public Student Evidence Collection Plan

## Objective

Build a carefully sourced evidence library of preparation experiences, recurring failure modes, recovery methods, course/resource use and exam-execution patterns. The first release is qualitative research, not a statistical survey and not an individual prediction engine.

The starter file is `data/student_mistake_seed.json`. It currently contains 10 source-linked records from public Reddit narratives and published education reports. It is a pilot seed only.

## Initial source families

1. **Public first-person student discussions:** Reddit JEE communities and public AMAs where the author describes their own preparation, mistakes, outcome or recovery process.
2. **Published aspirant interviews:** education reporting that quotes students discussing preparation decisions, mistakes, test practice, revision and exam-day experience.
3. **Public student blogs and long-form preparation retrospectives:** personal accounts with a clear exam cycle and preparation context.
4. **Consented / contributed records:** anonymised study logs, test-analysis summaries, course timelines and reflections voluntarily contributed by students.
5. **Expert / teacher guidance:** stored in a separate source class. It is useful for hypothesis generation but must never be relabelled as student-outcome evidence.

Quora, Instagram, YouTube comments and other sources may be added only through permitted public access, approved APIs, licensed datasets or manual review consistent with each service's terms. Do not bypass login, access controls, rate limits or privacy settings. Do not collect private messages, private groups or personal contact details.

## Starter-source examples

The seed file records a small range of experiences, including:
- a 2026 public Reddit account describing over-emphasis on problem volume versus concept/theory understanding;
- a 2026 JEE Advanced AMA reply describing execution and calculation errors;
- a 2026 Main-to-Advanced transition post emphasising exam-specific readiness checks rather than relying on Main rank comparisons;
- 2025 accounts discussing teacher/resource switching, accumulated backlog, irregular practice, mock-analysis quality, peer comparison, passive lecture consumption and revision/PYQ recovery;
- published reports that include selected student reflections or general academic guidance about planning, NCERT coverage, revision, last-minute mock volume, sleep and balancing board preparation.

These are examples of possible patterns, not proof of prevalence. Reddit claims are self-reported and not independently verified unless corroborated. Media reports may be selected anecdotes or expert guidance rather than cohort data. The seed records preserve those distinctions.

## Required record schema

Each evidence record should include:

- stable record ID;
- source URL, source type, publication/post date and collection date;
- exam cycle and student stage (only when stated);
- preparation context: coaching/self-study, course/batch, school/dropper status, study resources (only when stated);
- reported outcome and whether it is self-reported or independently verified;
- observed claim, paraphrased rather than reproduced as a long quotation;
- coded failure mode and likely mechanism;
- consequence described by the author;
- proposed prevention/recovery hypothesis (clearly labelled as Northstar's interpretation);
- sample size / denominator where known;
- confidence, evidence class, limitations and review status;
- deduplication key for cross-posted copies.

Never infer a student's identity, health, family situation or other sensitive traits. Keep only the minimum context needed for the learning question.

## Evidence classes and weighting

| Evidence class | Appropriate use | Limitation |
|---|---|---|
| Consented cohort dataset with defined denominator | Quantitative pattern analysis after quality checks | Selection and missing-data bias still need review |
| Verified first-person outcome with detailed timeline | Case-based learning and hypothesis generation | One person's path may not generalise |
| Self-reported first-person forum / blog post | Qualitative failure-mode library | Outcome and details may be unverifiable |
| Published student interview | Qualitative triangulation | Journalists select cases; not a representative sample |
| Teacher / expert guidance | Checklist and hypothesis source | Not evidence that a student actually made the mistake |
| Unattributed repost / short comment | Lead for further source discovery | Weak context and provenance; do not use as core evidence |

Do not compute prevalence from the number of times a theme appears in a search result, subreddit, or small convenience sample. Frequency statements require a defined collection frame, de-duplication, denominator, exam-year coverage and an explicit sampling limitation.

## Collection and review workflow

1. **Discover:** collect source URLs with search date, platform and query terms. Capture the original permalink, not only a search-result summary.
2. **Screen:** confirm the source is public and accessible under applicable terms; reject private, copied, spam or identity-seeking material.
3. **Extract:** record the student's stated context and outcome separately from the analyst's interpretation.
4. **Code:** assign one or more controlled tags (concept gap, passive lecture consumption, insufficient revision, weak PYQ coverage, resource hopping, backlog compounding, test-analysis failure, time management, question selection, calculation error, subject imbalance, Main/Advanced imbalance, unsustainable workload).
5. **Check:** de-duplicate cross-posts, verify dates, inspect the full source, note contradictions and separate opinion from measured evidence.
6. **Review:** a human reviewer confirms source quality, claim paraphrase, context and evidence class before publishing the record to the dataset.
7. **Update:** periodically check broken links, stale advice, exam pattern changes and the year-specific relevance of strategies.
8. **Use carefully:** let the risk analyst suggest safeguards, but only create a personal warning when the current student's own evidence matches the relevant mechanism.

## How community evidence should influence a student plan

Northstar should create two different outputs:

- **Risk-aware plan:** a preventive action placed into the student's schedule (for example, timed reattempts after a concept-repair block).
- **Risk alert:** a cautious explanation of a possible failure mode, why it may apply, what personal evidence supports it, and which observation would confirm or dismiss it.

A community pattern alone must never trigger a personal risk warning. First-person anecdotes should suggest questions to ask, not automatic diagnoses.

## Pilot milestones

- **Pilot 1 — source quality:** expand beyond the 10-record seed with a balanced set across exam years, preparation stages, outcomes and coaching/self-study contexts.
- **Pilot 2 — coding consistency:** test whether two reviewers independently assign similar failure-mode labels; resolve ambiguous taxonomy.
- **Pilot 3 — pattern summaries:** report themes with exact sample counts, source mix, exam-year range, denominator and limitations. Do not show a population percentage unless the collection methodology supports it.
- **Pilot 4 — student relevance:** validate whether a detected pattern predicts a useful intervention for a particular student's own records, then measure if the intervention helped.

## Current technical status

- `data/student_mistake_seed.json` stores the initial 10 records and limitations.
- The Brain & Risk Lab includes a community evidence importer and a separate evidence library.
- The importer accepts the Northstar JSON record list, skips duplicate IDs and rejects records without valid HTTP(S) source URLs.
- The imported records are included in the AI context as public community evidence with an explicit caution note.
- Live crawling, platform connectors, bulk collection, cohort statistics and human-review workflows are not yet implemented.
