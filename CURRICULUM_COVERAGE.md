# Curriculum coverage audit

**Snapshot date:** 2026-12-05  
This snapshot is derived from the registered lesson and glossary data by `curriculum-paths.js`, with retention and challenge counts read from their live registries after loading the data modules in `index.html` order. It reports the content currently present; it is not an exhaustive catalog of every language feature and does not guarantee professional mastery.

## What the counts mean

- **Instructional lessons** counts each language-specific authored lesson, including its final capstone, and excludes generated project checkpoints and optional shared foundations.
- **Lessons with coding practice** counts authored lessons with a linked, language-specific practice task. Walkthrough tracks use an external-tool acceptance review that the learner records; the app does not execute or independently grade those programs.
- **Project checkpoints** are inserted after each pair of instructional lessons before the final capstone. Each links to the two preceding lessons, includes project acceptance criteria, and points forward to the capstone. Its editor can continue from the prior checkpoint's saved code.
- **Key terms** counts distinct track glossary terms linked to at least one required lesson. It is a useful course vocabulary map, not an exhaustive dictionary.
- **Coverage audit** verifies that each required lesson has a named outcome, starter/example, and coding practice; each checkpoint has two lesson links and acceptance criteria; required outcome domains are mapped; terms link to lessons; and a capstone is present as the last required lesson. It does not compile every example in every possible toolchain.
- **Deep review** is a separate, staged teaching-quality audit. It checks for a mental model, language behavior, usefulness and trade-offs, a traced example, boundary or failure cases, applied practice, and course connections. Runtime/example verification is tracked separately from this content review.

## Track-by-track map

| Track | Instructional lessons | Lessons with coding practice | Project checkpoints | Key terms | Verification mode | Final capstone | Coverage audit |
|---|---:|---:|---:|---:|---|---|---|
| TypeScript | 57 | 57 | 28 | 86 | Local runner when toolchain is available | Portfolio: a typed workflow engine | Pass |
| Python | 43 | 43 | 21 | 32 | Local runner when toolchain is available | Portfolio: a resilient async ingestion pipeline | Pass |
| SQL | 41 | 41 | 20 | 24 | SQLite local runner | Portfolio: a concurrent booking and audit system | Pass |
| Rust | 44 | 44 | 21 | 37 | Local runner when toolchain is available | Portfolio: a bounded concurrent job runtime | Pass |
| Go | 44 | 44 | 21 | 28 | Local runner when toolchain is available | Portfolio: a resilient aggregation API | Pass |
| JavaScript | 44 | 44 | 21 | 33 | Node.js local runner | Portfolio: an accessible offline search workspace | Pass |
| Java | 45 | 45 | 22 | 28 | Local runner when toolchain is available | Portfolio: an asynchronous report service | Pass |
| PHP | 45 | 45 | 22 | 26 | Local runner when toolchain is available | Portfolio: a tenant-safe payment workflow | Pass |
| C++ | 45 | 45 | 22 | 29 | Local runner when toolchain is available | Portfolio: a stable C++ event-processing library | Pass |
| C# | 43 | 43 | 21 | 25 | Local runner when toolchain is available | Portfolio: a bounded streaming import service | Pass |
| Ruby | 31 | 31 | 15 | 18 | Local runner when toolchain is available | Capstone: Design a tested Ruby summary helper | Pass |
| C | 31 | 31 | 15 | 16 | Local runner when toolchain is available | Capstone: Design a tested C native helper | Pass |
| HTML | 12 | 12 | 5 | 22 | Walkthrough-only; learner-reported | Capstone: publish a neighborhood guide | Pass |
| CSS | 12 | 12 | 5 | 16 | Walkthrough-only; learner-reported | Capstone: build a responsive component system | Pass |
| Bash | 12 | 12 | 5 | 22 | Walkthrough-only; learner-reported | Capstone: implement a verified backup CLI | Pass |
| PowerShell | 12 | 12 | 5 | 25 | Walkthrough-only; learner-reported | Capstone: build an inventory reporting module | Pass |
| Kotlin | 12 | 12 | 5 | 24 | Walkthrough-only; learner-reported | Capstone: create a testable catalog service | Pass |
| Swift | 12 | 12 | 5 | 26 | Walkthrough-only; learner-reported | Capstone: build a typed asynchronous client | Pass |
| Dart | 12 | 12 | 5 | 23 | Walkthrough-only; learner-reported | Capstone: design a repository-backed feature | Pass |
| Scala | 12 | 12 | 5 | 24 | Walkthrough-only; learner-reported | Capstone: build a typed event service | Pass |
| R | 12 | 12 | 5 | 22 | Walkthrough-only; learner-reported | Capstone: deliver a defensible analysis | Pass |
| MATLAB | 12 | 12 | 5 | 21 | Walkthrough-only; learner-reported | Capstone: analyze a measured signal | Pass |
| Lua | 12 | 12 | 5 | 21 | Walkthrough-only; learner-reported | Capstone: create a narrow plugin API | Pass |
| Perl | 12 | 12 | 5 | 28 | Walkthrough-only; learner-reported | Capstone: build a robust log CLI | Pass |
| Haskell | 12 | 12 | 5 | 26 | Walkthrough-only; learner-reported | Capstone: parse data with explicit errors | Pass |
| Elixir | 12 | 12 | 5 | 22 | Walkthrough-only; learner-reported | Capstone: process events with OTP | Pass |
| F# | 12 | 12 | 5 | 22 | Walkthrough-only; learner-reported | Capstone: process data with explicit results | Pass |
| Objective-C | 12 | 12 | 5 | 20 | Walkthrough-only; learner-reported | Capstone: design a safe data library | Pass |
| Laravel | 17 | 17 | 8 | 54 | Walkthrough-only; learner-reported | Capstone: deliver a secure publishing API | Pass |
| PLC | 17 | 17 | 8 | 52 | Walkthrough-only; learner-reported | Capstone: design a fail-safe batch mixing controller | Pass |
| **Total** | **739** | **739** | **345** | **852** | **12 local-runner / 18 walkthrough-only tracks** | **30 capstones** | **Pass (30/30)** |

## Lesson-depth review status

As of 2026-12-05, the deeper-review batches cover 195 of 739 authored instructional lessons across the 30 registered tracks. This is a partial quality pass; it does not mean that a whole track or every language feature is complete.

Each deep-reviewed lesson adds a layered mental model, language-specific evaluation or data behavior, use cases and trade-offs, an input-to-output walkthrough, misconceptions and boundary risks, hands-on practice requirements with hints and checks, and links to prerequisite or later ideas. These sections appear inside the lesson, and the course coverage panel lists reviewed and remaining lesson IDs per track.

| Track group | Lessons in scope | Deep-reviewed | Awaiting depth review |
|---|---:|---:|---:|
| Original ten tracks | 451 | 93 | 358 |
| Ruby and C | 62 | 6 | 56 |
| 16 additional walkthrough tracks | 192 | 96 | 96 |
| Laravel and PLC | 34 | 0 | 34 |
| **Total** | **739** | **195** | **544** |

The current lesson-ID coverage is summarized below. TypeScript has all 57 instructional lessons deep-reviewed: `typescript-path-first-code` plus 56 lessons in `core-mechanics-2026-11`. Python, SQL, Rust, Go, JavaScript, Java, PHP, C++, and C# each have four reviewed lessons: the first-program lesson plus three core-mechanics lessons. Ruby and C have their first three beginner lessons reviewed. HTML, CSS, Bash, PowerShell, Kotlin, Swift, Dart, Scala, R, MATLAB, Lua, Perl, Haskell, Elixir, F#, and Objective-C each have the first three beginner and first three intermediate lessons reviewed. Laravel and PLC currently have no deep-review entries. The course coverage panel carries the complete IDs and batch names.

Each registered lesson carries a `depthReview` state. The per-track `coverageMap.depthReview.reviewedLessons` lists completed IDs and batches, while `remainingLessonIds` lists authored teaching lessons still needing the depth pass. Stage quizzes and generated project checkpoints are excluded from this lesson-depth denominator. Example review is counted as complete only when its status is `reviewed` or `verified` and its verification method is `runtime-executed` or `walkthrough-reviewed`. Reviewer inspection does not imply that code ran. Of 195 deep-reviewed lessons, 100 have completed language-example review: five runtime-executed and 95 walkthrough-reviewed; the other 95 deep-reviewed lessons still have pending example review.

### Depth and language-example review by track

The pending example count below uses the instructional-lesson denominator. It includes lessons awaiting depth review as well as deep-reviewed lessons whose example review is still pending.

| Track | Deep-reviewed | Awaiting depth | Runtime-executed | Walkthrough-reviewed | Example pending |
|---|---:|---:|---:|---:|---:|
| TypeScript | 57 | 0 | 0 | 0 | 57 |
| Python | 4 | 39 | 0 | 0 | 43 |
| SQL | 4 | 37 | 1 | 0 | 40 |
| Rust | 4 | 40 | 0 | 0 | 44 |
| Go | 4 | 40 | 0 | 0 | 44 |
| JavaScript | 4 | 40 | 1 | 0 | 43 |
| Java | 4 | 41 | 0 | 0 | 45 |
| PHP | 4 | 41 | 0 | 0 | 45 |
| C++ | 4 | 41 | 0 | 0 | 45 |
| C# | 4 | 39 | 0 | 0 | 43 |
| Ruby | 3 | 28 | 0 | 1 | 30 |
| C | 3 | 28 | 0 | 1 | 30 |
| HTML | 6 | 6 | 0 | 6 | 6 |
| CSS | 6 | 6 | 0 | 6 | 6 |
| Bash | 6 | 6 | 0 | 6 | 6 |
| PowerShell | 6 | 6 | 3 | 3 | 6 |
| Kotlin | 6 | 6 | 0 | 6 | 6 |
| Swift | 6 | 6 | 0 | 6 | 6 |
| Dart | 6 | 6 | 0 | 6 | 6 |
| Scala | 6 | 6 | 0 | 6 | 6 |
| R | 6 | 6 | 0 | 6 | 6 |
| MATLAB | 6 | 6 | 0 | 6 | 6 |
| Lua | 6 | 6 | 0 | 6 | 6 |
| Perl | 6 | 6 | 0 | 6 | 6 |
| Haskell | 6 | 6 | 0 | 6 | 6 |
| Elixir | 6 | 6 | 0 | 6 | 6 |
| F# | 6 | 6 | 0 | 6 | 6 |
| Objective-C | 6 | 6 | 0 | 6 | 6 |
| Laravel | 0 | 17 | 0 | 0 | 17 |
| PLC | 0 | 17 | 0 | 0 | 17 |
| **Total** | **195** | **544** | **5** | **95** | **639** |

### TypeScript language-example audit (2026-11-19)

The read-only audit covered all 57 TypeScript lessons, their worked examples, traces, boundaries, and transfer examples/rubrics. Node.js `v24.21.0` executed the extracted code payloads with `~~experimental-strip-types`; TypeScript `7.0.2` was used for targeted compiler checks. Node's type stripping checks JavaScript parsing and execution, not TypeScript types. A separate TypeScript check under strict settings found configuration-specific compile failures called out below.

The lesson-level execution labels are:

- **Runtime-executed (55):** `typescript-path-first-code`, `ts-1-1`, `ts-2-1`, `typescript-path-javascript-prerequisites`, `typescript-complete-typescript-1`, `typescript-complete-additional-1`, `typescript-complete-additional-2`, `typescript-checkpoint-beginner`, `ts-1-2`, `ts-1-3`, `ts-2-2`, `ts-3-1`, `ts-3-2`, `ts-4-1`, `ts-5-1`, `typescript-path-functions-api-design`, `typescript-path-modules-tooling`, `typescript-complete-typescript-2`, `typescript-complete-typescript-3`, `blueprint-typescript-i-01`, `blueprint-typescript-i-02`, `typescript-checkpoint-intermediate`, `ts-4-2`, `ts-5-2`, `typescript-path-runtime-validation`, `typescript-complete-typescript-4`, `typescript-complete-typescript-5`, `typescript-complete-typescript-6`, `blueprint-typescript-a-01`, `blueprint-typescript-a-02`, `blueprint-typescript-a-03`, `blueprint-typescript-a-04`, `typescript-path-testing-design`, `typescript-path-typed-taskboard-capstone`, `typescript-complete-typescript-7`, `blueprint-typescript-p-01`, `blueprint-typescript-p-02`, `typescript-mastery-lab-typed-event-map`, `typescript-checkpoint-expert`, `typescript-master-type-level-route-contracts`, `typescript-master-satisfies-plugin-registry`, `typescript-checkpoint-mastery`, `typescript-debugging-practice-lab`, `typescript-debugging-practice-review`, `typescript-testing-practice-lab`, `typescript-testing-practice-review`, `typescript-refactoring-practice-lab`, `typescript-refactoring-practice-review`, `typescript-algorithm-practice-lab`, `typescript-algorithm-practice-review`, `typescript-graph-practice-lab`, `typescript-graph-practice-review`, `typescript-dynamic-programming-practice-lab`, `typescript-dynamic-programming-practice-review`, and `typescript-master-portfolio-workflow-engine`.
- **Walkthrough-reviewed (2):** `typescript-complete-typescript-8` and `typescript-checkpoint-advanced` include `package.json` payloads, which were checked as JSON rather than run as TypeScript. `typescript-path-modules-tooling` was split at its `math.ts`/`app.ts` labels before compiling and running; the consumer printed `8`.

The 114 extracted TypeScript payload files produced 110 successful Node executions and four expected single-file failures: one snippet displayed two modules in one code block, and three code blocks were package-manifest JSON. The two-module example worked when separated into its intended files. The JSON manifests parsed successfully as JSON. Standalone functions whose dependencies were omitted were syntax/runtime-loaded but their behavior was checked from the stated preconditions and traces.

The audit recommends these 29 lessons as ready for their example and transfer review fields to move from `pending` to `reviewed`: `typescript-path-first-code`, `ts-1-1`, `ts-2-1`, `typescript-complete-typescript-1`, `typescript-complete-additional-1`, `typescript-complete-additional-2`, `ts-1-2`, `ts-1-3`, `ts-3-1`, `ts-3-2`, `ts-4-1`, `ts-5-1`, `typescript-path-modules-tooling`, `typescript-complete-typescript-2`, `ts-5-2`, `blueprint-typescript-a-02`, `blueprint-typescript-a-04`, `typescript-complete-typescript-8`, `typescript-checkpoint-advanced`, `blueprint-typescript-p-02`, `typescript-mastery-lab-typed-event-map`, `typescript-checkpoint-expert`, `typescript-master-type-level-route-contracts`, `typescript-debugging-practice-lab`, `typescript-testing-practice-lab`, `typescript-testing-practice-review`, `typescript-refactoring-practice-lab`, `typescript-refactoring-practice-review`, and `typescript-algorithm-practice-lab`.

Keep these 28 lessons pending until the findings below are corrected and rechecked: `typescript-path-javascript-prerequisites`, `typescript-checkpoint-beginner`, `ts-2-2`, `typescript-path-functions-api-design`, `typescript-complete-typescript-3`, `blueprint-typescript-i-01`, `blueprint-typescript-i-02`, `typescript-checkpoint-intermediate`, `ts-4-2`, `typescript-path-runtime-validation`, `typescript-complete-typescript-4`, `typescript-complete-typescript-5`, `typescript-complete-typescript-6`, `blueprint-typescript-a-01`, `blueprint-typescript-a-03`, `typescript-path-testing-design`, `typescript-path-typed-taskboard-capstone`, `typescript-complete-typescript-7`, `blueprint-typescript-p-01`, `typescript-master-satisfies-plugin-registry`, `typescript-checkpoint-mastery`, `typescript-debugging-practice-review`, `typescript-algorithm-practice-review`, `typescript-graph-practice-lab`, `typescript-graph-practice-review`, `typescript-dynamic-programming-practice-lab`, `typescript-dynamic-programming-practice-review`, and `typescript-master-portfolio-workflow-engine`.

Findings requiring curriculum follow-up:

| Lesson ID | File and line | Finding |
|---|---|---|
| `typescript-path-javascript-prerequisites` | `expanded-curriculum.js:137` | `totalWithTax` rejects negative prices but says the price must be positive; zero is accepted. Align the condition and message. |
| `typescript-checkpoint-beginner` | `deep-learning-curriculum.js:892` | The risk says the predicate accepts 101, while the worked example at line 896 rejects values above 100. |
| `ts-2-2` | `deep-learning-curriculum.js:848` | `Number(text)` accepts `""` and whitespace as zero and accepts hexadecimal strings such as `"0x10"`; define the parser's accepted textual format. Runtime probe returned `0, 0, 16, 2` for `"", " ", "0x10", "2"`. |
| `typescript-path-functions-api-design` | `deep-learning-curriculum.js:853` | A plain `(value: T) => boolean` predicate does not narrow a type; returning false cannot make later code unsound. The explanation conflates boolean predicates with `value is U` type predicates. |
| `typescript-complete-typescript-3` | `comprehensive-curriculum.js:16` | The lesson's `console.assert` checks can log failures without failing the process. The depth note warns about this, but the lesson's test example is weak evidence for CI; use a throwing assertion or an actual test runner. |
| `blueprint-typescript-i-01` | `comprehensive-curriculum.js:141` | The parser uses `in` for field checks and does not reject non-plain objects; inherited properties can satisfy a runtime shape check. Prefer explicit own-property checks and a deliberate object-shape policy. |
| `blueprint-typescript-i-02` | `comprehensive-curriculum.js:156` | The versioned parser also accepts inherited fields through `in`; validate the transport object's own fields before normalization. |
| `typescript-checkpoint-intermediate` | `deep-learning-curriculum.js:908` | The worked example uses `Object.hasOwn`, but its linked solution uses `in`; inherited fields can pass the solution's validation. Keep the implementation and lesson contract aligned. |
| `ts-4-2` | `deep-learning-curriculum.js:857` | The trace describes a `never` exhaustiveness check, while the worked example is a two-way conditional and contains no `never` guard. Demonstrate the claimed exhaustiveness proof or narrow the claim. |
| `typescript-path-runtime-validation` | `expanded-curriculum.js:141` | The first `readName` example can fall through without returning; it fails the repository's `noImplicitReturns` compiler option. The deep transfer guard also trusts inherited `host`/`port` properties (`deep-learning-curriculum.js:859`). |
| `typescript-complete-typescript-4` | `comprehensive-curriculum.js:17` | `fetchProfile`, `fetchAlerts`, `loadProfile`, and `loadAlerts` have no declarations/imports in the shown snippets, so the sample does not typecheck as presented. Add declarations or label the omitted dependencies. |
| `typescript-complete-typescript-5` | `comprehensive-curriculum.js:18` | `readAge` has a return path with no explicit result; it fails the repository's `noImplicitReturns` setting. |
| `typescript-complete-typescript-6` | `deep-learning-curriculum.js:862` | The trace says it compares array scan and `Set` with identical probes, but the worked code times only the `Set` path. The trace does not describe the code being shown. |
| `blueprint-typescript-a-01` | `deep-learning-curriculum.js:879` | The transfer string is mojibake; the grapheme counter prints `33`, not the comment's `1`. Replace the intended emoji with source-safe text and rerun the count. |
| `blueprint-typescript-a-03` | `comprehensive-curriculum.js:201` | A minimum length of 32 accepts predictable values such as 32 repeated characters; length alone does not establish entropy or secret strength. State the limited check accurately and use generated secrets. |
| `typescript-path-testing-design` | `expanded-curriculum.js:142` | Its `parseCount` uses `Number(text)` and therefore accepts empty/whitespace as zero and hexadecimal input. Define a decimal-only grammar or document coercion as part of the API. |
| `typescript-path-typed-taskboard-capstone` | `expanded-curriculum.js:225` | `add` stores and returns the caller's object reference. Runtime mutation of that object changes internal board state; the shown implementation also does not validate the claimed external input boundary. |
| `typescript-complete-typescript-7` | `comprehensive-curriculum.js:20` | The public parser repeats the `Number(text)` coercion issue: empty/whitespace inputs become zero and hexadecimal text is accepted. |
| `blueprint-typescript-p-01` | `comprehensive-curriculum.js:231` | `rename` assigns `createdAt: now()`, replacing the original creation time. Preserve `createdAt` or model a separate `updatedAt`. |
| `typescript-master-satisfies-plugin-registry` | `deep-learning-curriculum.js:869` | The transfer plugin converts `unknown` with `String(input)`, which accepts/coerces malformed inputs; the rubric asks for runtime rejection without specifying or demonstrating a guard. |
| `typescript-checkpoint-mastery` | `deep-learning-curriculum.js:935` | The trace and rubric describe an async workflow transition with cancellation and payments, but the worked example is a payment reducer and the alternate example is a different generic state reducer. Align the scenario, trace, alternate example, and rubric. |
| `typescript-debugging-practice-review` | `debugging-curriculum.js:6` | The deliberate off-by-one starter also indexes `scores[index]`; with `noUncheckedIndexedAccess`, that produces an additional `number | undefined` type error and distracts from the intended boundary bug. |
| `typescript-algorithm-practice-review` | `deep-learning-curriculum.js:983` | The trace uses `[8,3,4,8]` and predicts `8`, while the worked example at line 992 calls `[1,2,3,2,1]` and prints `2`. |
| `typescript-graph-practice-lab` | `graph-practicum-curriculum.js:19` | Queue, distance, and adjacency-list indexed reads are possibly undefined under the repository's `noUncheckedIndexedAccess` setting. |
| `typescript-graph-practice-review` | `deep-learning-curriculum.js:1004` | The BFS code has the same unchecked queue, distance, and graph indexing; the runtime trace does not catch the static errors under project settings. |
| `typescript-dynamic-programming-practice-lab` | `dynamic-programming-practicum-curriculum.js:19` | The `dp` indexed reads are possibly undefined with `noUncheckedIndexedAccess`; the risk also says zero-valued coins break progress, though this amount-ascending loop still terminates. |
| `typescript-dynamic-programming-practice-review` | `deep-learning-curriculum.js:1016` | The worked code's table reads fail `noUncheckedIndexedAccess`. Its alternate example allows one million steps while storing every growing `BigInt`; that cap is not a practical memory bound for O(n) increasingly large values. |
| `typescript-master-portfolio-workflow-engine` | `deep-learning-curriculum.js:870` | The trace claims validation of state/event pairs plus async persistence and telemetry, but the worked reducer takes only an event, returns `idle` for `start`, and performs none of those operations. |

These are reviewer recommendations only: the TypeScript curriculum's `exampleReview`, transfer `exampleReview`, and `rubricReview` fields remain `pending` because this audit is read-only. Do not mark any of the 28 held lessons reviewed until the relevant claim/code/rubric is corrected and re-audited.

“Runtime-executed” means a language reviewer ran the example in a separate runtime; it does not mean this course app's runner executed that example. Walkthrough-reviewed examples were checked without execution.

## Lesson retention coverage

**Snapshot date:** 2026-12-05. `lesson-retention-curriculum.js` registers a descriptor and three lesson-scoped recall/trace/transfer prompts for each of the **1,744 course records across 30 tracks**. It reuses the spaced-review scheduler and notebook rather than creating a second review store. Records include instructional lessons, assessment-only prompts, and generated checkpoints.

The status counts below come from each descriptor's `status`. `TransferReview status pending` counts records whose `reviewEvidence.transferReviewStatus` is exactly `pending`, whether or not the rest of that record meets recall readiness. The separate retention transfer gate counts recall-ready records that still lack both an approved alternate example and rubric; it also includes records whose transfer review is not yet authored.

| Readiness or review evidence | Records | Meaning |
|---|---:|---|
| Recall-ready | 100 | Required explanation, mental model, worked example and trace, boundaries, trade-offs, practice, example review, and recall evidence are present. |
| Fully retention-ready | 0 | Requires recall readiness plus an approved language-specific transfer example and rubric. |
| `needs-work` status | 1,644 | The record does not yet meet the recall-ready bar. |
| `transferReview` status pending | 187 | The record's transfer review is explicitly marked pending. |
| Recall-ready records with incomplete transfer gate | 100 | These recall-ready records still need an approved alternate example and rubric. |

The descriptor status counts sum to 1,744: 100 recall-ready, 0 retention-ready, and 1,644 needs-work. By record type, there are 739 instructional lessons, 660 assessment-only records, 345 project checkpoints, and no separate supplemental records. All 100 recall-ready records are instructional; all 345 checkpoints and all 660 assessment-only records remain needs-work. A lesson prompt or learner progress record alone cannot make a record retention-ready.

### Retention readiness by track

| Track | Records | Recall-ready | Retention-ready | Needs-work | Transfer status pending | Recall-ready transfer gate incomplete |
|---|---:|---:|---:|---:|---:|---:|
| TypeScript | 107 | 0 | 0 | 107 | 57 | 0 |
| Python | 86 | 0 | 0 | 86 | 0 | 0 |
| SQL | 83 | 1 | 0 | 82 | 0 | 1 |
| Rust | 87 | 0 | 0 | 87 | 0 | 0 |
| Go | 87 | 0 | 0 | 87 | 0 | 0 |
| JavaScript | 87 | 1 | 0 | 86 | 0 | 1 |
| Java | 89 | 0 | 0 | 89 | 0 | 0 |
| PHP | 89 | 0 | 0 | 89 | 0 | 0 |
| C++ | 89 | 0 | 0 | 89 | 0 | 0 |
| C# | 86 | 0 | 0 | 86 | 0 | 0 |
| Ruby | 68 | 1 | 0 | 67 | 0 | 1 |
| C | 68 | 1 | 0 | 67 | 0 | 1 |
| HTML | 39 | 6 | 0 | 33 | 6 | 6 |
| CSS | 39 | 6 | 0 | 33 | 6 | 6 |
| Bash | 39 | 6 | 0 | 33 | 6 | 6 |
| PowerShell | 39 | 6 | 0 | 33 | 6 | 6 |
| Kotlin | 39 | 6 | 0 | 33 | 6 | 6 |
| Swift | 39 | 6 | 0 | 33 | 6 | 6 |
| Dart | 39 | 6 | 0 | 33 | 6 | 6 |
| Scala | 39 | 6 | 0 | 33 | 6 | 6 |
| R | 39 | 6 | 0 | 33 | 6 | 6 |
| MATLAB | 39 | 6 | 0 | 33 | 6 | 6 |
| Lua | 39 | 6 | 0 | 33 | 6 | 6 |
| Perl | 39 | 6 | 0 | 33 | 6 | 6 |
| Haskell | 39 | 6 | 0 | 33 | 6 | 6 |
| Elixir | 39 | 6 | 0 | 33 | 6 | 6 |
| F# | 39 | 6 | 0 | 33 | 6 | 6 |
| Objective-C | 39 | 6 | 0 | 33 | 6 | 6 |
| Laravel | 47 | 0 | 0 | 47 | 17 | 0 |
| PLC | 47 | 0 | 0 | 47 | 17 | 0 |
| **Total** | **1,744** | **100** | **0** | **1,644** | **187** | **100** |

For learners, lesson completion, self-rated recall, coding-practice evidence, saved teach-back, and later review remain distinct. Recall answers use the existing `cc_socratic_notes`, `cc_socratic_answers`, and `cc_spaced_reviews` storage; lesson-retention evidence uses `cc_lesson_retention_v1`. These records stay browser-local and language-scoped. A recall attempt is not automatically graded as understanding.

## Coding Challenges and Problem Packs

The live challenge catalog contains **149 challenges: 95 runner-backed and 54 walkthrough-only**. The 12 local-runner tracks have eight challenges each except SQL, which has seven. Each of the 18 walkthrough-only tracks has three challenges; these require the learner to use the external tool and record acceptance evidence.

| Problem Pack | Total | Runner-backed | Walkthrough-only |
|---|---:|---:|---:|
| Warmup & Boundary Contracts | 41 | 23 | 18 |
| Bug Hunt & Defensive Repair | 23 | 12 | 11 |
| Core Data Structures & Sliding Windows | 51 | 33 | 18 |
| Search, Graphs & Dynamic Programming | 24 | 24 | 0 |
| Language Idioms, Safe Parsing & Queries | 10 | 3 | 7 |
| **Total** | **149** | **95** | **54** |

Challenge definitions are registered from `coding-challenges-catalog.js`; the five pack definitions come from `coding-challenge-packs.js`. Walkthrough-only challenges do not call `/api/run` or claim automated grading. Challenge status and solution evidence are separate from lesson completion.
## Required completion evidence

A track reaches 100% only when every required lesson is marked complete, every lesson's coding task evidence matches the learner's current code, configured runtime tests pass, every generated checkpoint is complete, the capstone coding evidence is current, and the capstone self-review is complete. The self-review requires at least 10/12 points, nonzero correctness and testing ratings, and written design-decision, failure, and next-step notes. A course with missing curriculum mappings also stays below 100% until the mapping is repaired.

For the 18 walkthrough-only tracks (the 16 additional tracks plus Laravel and PLC), the external verification record is explicitly learner-reported. It proves that the learner recorded a check against listed acceptance criteria; it is not proof that this app executed the program. PLC examples and its interactive preset scan-cycle simulator do not compile IEC 61131-3 or certify a safety function. The 12 local-runner tracks still depend on toolchain availability and the configured checks described in the README.

The structural coverage audit found no missing required lesson outcomes, coding practice links, outcome domains, checkpoint links, glossary lesson links, or final capstones in the 30 registered tracks. The depth-review batch remains partial as listed above. Neither result claims that every possible term or edge case is covered, that every example has been compiled by every language version, or that any course guarantees professional mastery.
