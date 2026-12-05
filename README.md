# Polyglot Programming School

An interactive, browser-based course for learning through reading, predicting, writing, testing, and explaining code. The live catalog has **30 tracks**. Each track has its own ordered path, saved progress, coding practice, glossary links, and capstone. Shared Coding Foundations and the Study Library provide optional supplemental material.

## Supported tracks

**12 local-runner tracks:** TypeScript, Python, SQL, Rust, Go, JavaScript, Java, PHP, C++, C#, Ruby, and C. The runner uses SQLite for SQL and depends on installed local toolchains for languages beyond JavaScript and TypeScript.

**18 walkthrough-only tracks:** HTML, CSS, Bash, PowerShell, Kotlin, Swift, Dart, Scala, R, MATLAB, Lua, Perl, Haskell, Elixir, F#, Objective-C, **Laravel**, and **PLC & Industrial Control (IEC 61131-3)**. These tracks provide setup instructions and external acceptance checks; this app does not execute or automatically grade them. Laravel remains walkthrough-only even though the PHP track has a local runner. PLC Structured Text is walkthrough-only and is not compiled by the app.

HTML is a markup language, CSS is a styling language, and SQL is a relational query language. They are taught according to their actual roles rather than presented as general-purpose programming languages.

## Learning path and coverage

The current catalog contains **739 instructional lessons**, all with a linked coding-practice task, **345 generated project checkpoints**, and **852 distinct key glossary terms** linked to required lessons. A checkpoint follows each pair of lessons before the capstone. The final lesson in every track is its capstone. These counts describe catalog structure and do not guarantee professional mastery. See [CURRICULUM_COVERAGE.md](CURRICULUM_COVERAGE.md) for the per-track inventory and audit results.

All 30 tracks pass the current structural coverage audit for required outcomes, practice links, mapped domains, checkpoint relationships, glossary lesson links, and capstone presence. This audit does not establish that every feature or edge case is covered, or that every example compiles on every toolchain.

Lesson depth is reviewed separately from structural coverage. **195 of 739 lessons are deep-reviewed; 544 await that pass.** For language-example review, 5 examples are runtime-executed in a reviewer-selected runtime, 95 are walkthrough-reviewed without execution, and 639 remain pending. Runtime-executed does not mean the app's local runner executed the example. See [CURRICULUM_COVERAGE.md](CURRICULUM_COVERAGE.md) for track-level status and review dates.

The retention curriculum currently has **1,744 course records**: 100 are recall-ready, 0 are fully retention-ready, and 1,644 have `needs-work` status. A further 187 records currently carry a pending transfer-review status; 100 recall-ready records still need an approved alternate transfer example and rubric before they can become retention-ready. The 660 assessment-only records and 345 project checkpoints also need standalone teaching evidence to meet the current readiness bar. Recall prompts and saved learner progress do not by themselves prove understanding.

Practice and diagnostic views are filtered to the selected language and have prompts for all 30 tracks. Walkthrough-only tracks use learner-reported external checks. The optional Study Library covers shared topics such as algorithms, testing, debugging, security, architecture, and delivery.

## Coding Challenges and Problem Packs

The Coding Challenges arena contains **149 challenges**: 95 runner-backed challenges across the 12 local-runner tracks and 54 walkthrough-only challenges across the 18 external-tool tracks. Five data-driven Problem Packs organize practice by skill:

1. Warmup & Boundary Contracts
2. Bug Hunt & Defensive Repair
3. Core Data Structures & Sliding Windows
4. Search, Graphs & Dynamic Programming
5. Language Idioms, Safe Parsing & Queries

Challenge statements, samples, hints, editorials, and reference solutions live in [coding-challenges-catalog.js](coding-challenges-catalog.js); pack metadata lives in [coding-challenge-packs.js](coding-challenge-packs.js). Challenge solving has its own status, drafts, custom input, submission history, and takeaway note. It does not change lesson completion or lesson-editor drafts.

Challenge data is saved in browser-local `localStorage` under keys such as `cc_challenge_bank_progress_v1`, `cc_challenge_bank_draft_<problemId>`, and `cc_challenge_bank_stdin_<problemId>`. The app's version 1 and version 2 progress backups include valid `cc_*` challenge records and drafts. Backup files may contain code and personal notes; store them privately.

## PLC Scan-Cycle Simulator

The PLC track includes an interactive scan-cycle trace simulator for four preset IEC 61131-3 teaching scenarios: seal-in and NC wire-break behavior; `R_TRIG` and `TON`; 4–20 mA scaling and hysteresis; and a `CASE` batch state machine with first-out fault latching. The simulator models only those preset scenarios in the browser. It is **not a PLC compiler or certified safety controller**, does not verify a real machine safety function, and must not be used to control or validate live equipment. Standard PLC logic does not replace certified safety hardware or a safety-rated controller.

## Runtime availability and safety

The local runner is available for JavaScript (Node.js), TypeScript, and SQLite-backed SQL. It can also use Python 3, Rust, Go, Java, PHP, C, C++, C#, and Ruby when the corresponding local toolchain is installed. The server reports optional runtime availability at startup.

The 18 walkthrough-only tracks listed above have disabled Run controls and provide official-tool setup or acceptance guidance. No in-app execution or automated grading is claimed for them. Swift and Objective-C platform work commonly requires Apple's macOS/Xcode toolchain; MATLAB may require a license.

The runner executes learner programs with the permissions of the account running the local server. Run only code you trust and keep the server local. It has request, time, and output limits but is **not a hardened sandbox**. Code-run requests are restricted to the configured course origin and port.

## Study tips

1. Start with the first lesson in your chosen track and use its syllabus to see the stages.
2. Read the explanation and predict the example's behavior before checking the walkthrough.
3. Solve the practice task yourself; reveal hints progressively and use official references when needed.
4. Check typical and boundary cases, then explain the result in your own words.
5. Use Practice and spaced Review to revisit ideas from the selected track.
6. Ask an AI assistant for an explanation or one hint at a time, verify its suggestions, and explain the solution yourself.

Walkthrough-only exercises require the learner to run or inspect work with the documented external tool and record the result. The app does not claim automatic execution or code scoring for those tracks.

## Local setup

Use Node.js 22.13 or newer. From the project directory:

```bash
npm ci
npm start
```

Open `http://127.0.0.1:4173`. If you choose another port, set `PORT` before starting the server and use the exact local origin it prints. `package-lock.json` is tracked for reproducible dependency installation.

For development checks, run:

```bash
npm run typecheck
```

JavaScript syntax checks are included in the GitHub Actions quality workflow. Optional runtimes are detected when the server starts; restart it after installing a toolchain.

## Project layout

- `index.html`, `styles.css`, and `app.js`: learning interface, navigation, challenge experience, and browser-local progress.
- `server.js`: local static server and optional runner API. Learner code is untrusted and runs with the local server account's permissions.
- `content.js`, `expanded-curriculum.js`, `comprehensive-curriculum.js`, `additional-language-curriculum.js`, and other curriculum modules: course data and registered tracks.
- `professional-language-curriculum.js`: extensible registration for walkthrough-only professional tracks, including Laravel and PLC.
- `coding-challenges-catalog.js` and `coding-challenge-packs.js`: challenge definitions and the five Problem Packs.
- `curriculum-paths.js`: project checkpoints, capstone ordering, and structural coverage maps.
- `lesson-retention-curriculum.js`: recall prompts, spaced-review links, and readiness evidence.
- `deep-learning-curriculum.js`: staged deeper explanations and transfer-review content.
- `glossary-catalog.js`, practice modules, and Study Library modules: glossary metadata and supplemental learning prompts.
- `CURRICULUM_COVERAGE.md`: the dated, data-derived live coverage snapshot.
- `COMPLETE_SYLLABUS_BLUEPRINT.md`: proposed follow-up lessons mapped to the 10-Pillar Production Mastery Standard.
- `.github/workflows/quality.yml`: clean-checkout dependency installation, JavaScript syntax checks, and TypeScript typecheck.

## Progress storage and backup

Progress stays in the current browser profile's `localStorage`, scoped to the exact site origin (scheme, host, and port). It is not account storage, server-side persistence, or cloud sync. Existing `cc_*` keys are retained, so earlier per-track lesson progress, lesson drafts, practice records, notes, reviews, challenge data, and capstone reflections remain available.

Lesson code, input, notes, and reflections save as you work. Challenge state uses separate `cc_challenge_bank_*` keys, so challenge drafts and submissions do not replace lesson drafts or change lesson completion. The challenge takeaway is stored with that problem's challenge progress.

Open **Review → Progress & Backup** to export a timestamped versioned JSON backup. Restore can merge with the current browser or replace this app's progress. Version 1 and version 2 backups are supported; the whole backup is validated before stored progress changes. Restore never executes code. A backup can contain learner code and private notes, so keep it somewhere private.

There is no account or cloud synchronization. Cross-device sync would require a deployed backend, authentication and authorization, transport security, server-side validation, privacy controls, and conflict resolution. Exporting and restoring a local JSON backup is the supported transfer method.

## Codex project specialists

Project-scoped Codex profiles are listed in `.codex/agents/`. They cover curriculum design, language-example review, runner security, frontend accessibility, and read-only quality review. Follow [AGENTS.md](AGENTS.md) for file ownership and coordination. A quality review is read-only; the parent session must use read-only permission mode because a profile cannot override its sandbox.
