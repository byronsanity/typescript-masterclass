# Polyglot Programming School

An interactive, browser-based course for learning a chosen language by reading, predicting, writing, testing, and explaining code. The catalog contains 28 explicitly named tracks. Selecting a track opens that language's own ordered course from its first lesson; no coding experience is assumed. Shared **Coding Foundations: Start from Zero** lessons follow the language path, and the cross-language Study Library is labeled supplemental.

## Supported tracks

The existing tracks and their saved progress keys are preserved:

- TypeScript, Python 3, SQL, Rust, Go, JavaScript, Java, PHP, C++, C#, Ruby, and C.

The catalog also adds beginner-to-professional guided tracks for:

- HTML, CSS, Bash, PowerShell, Kotlin, Swift, Dart, Scala, R, MATLAB, Lua, Perl, Haskell, Elixir, F#, and Objective-C.

HTML is a **markup language** that describes document structure. CSS is a **styling language** that describes presentation. SQL is a **query language** for relational data. These tracks teach their real roles and are not presented as general-purpose programming languages.

## Learning path and scope

Each selected track begins with its own syntax and concepts. Learners can open the optional shared foundations section after the language capstone for transferable ideas such as planning, tracing, testing, debugging, and using documentation or AI as a tutor.

Every required lesson has a named outcome, a language-specific starter/example, and a coding practice. Older review-only lessons now pair their recall questions with a linked language task. After each two instructional lessons, the course inserts a checkpoint that continues the learner's saved project code and lists acceptance criteria. The last required lesson is the track's capstone, with a language-specific starter and project requirements. Checkpoints link back to the two lessons they apply and forward to the final capstone.

The original 12 tracks contain 31–49 authored instructional lessons each; the 16 added tracks contain 12 authored lessons each across beginner, intermediate, advanced, and professional stages. Every track has a mapped checkpoint after each pair of instructional lessons. See [CURRICULUM_COVERAGE.md](CURRICULUM_COVERAGE.md) for per-language lesson, practice, checkpoint, glossary, and capstone counts. The interactive **Review → Curriculum coverage** view links each mapped outcome and key term to lessons, coding practice, project checkpoints, and the final capstone. It also surfaces any missing mapping; a track with coverage gaps cannot show 100% completion.

Topics are tailored to each track and use its own syntax and examples. The curriculum covers language fundamentals, types and data, control flow, functions, errors, modules, tools, debugging, testing, security, performance, architecture, collaboration, and delivery at a level appropriate to the track. The 16 added tracks use documented external tools; the app asks learners to record a self-reported run and acceptance review but does not execute or independently grade those programs. The coverage map is a practical scope guide, not a claim to include every language feature or guarantee professional mastery.

Lesson depth is reviewed in staged batches. The first two batches cover 112 of 697 authored lessons across the course; the per-track coverage map lists reviewed lesson IDs and lessons still awaiting that pass. Deep-reviewed lessons add a mental model, language-specific behavior, trade-offs, worked trace, edge and failure cases, coding requirements with hints and checks, and course connections. This content stays in data modules such as `deep-learning-curriculum.js` and the registered language curriculum modules; `app.js` renders the lessons and review state. Language-example review is tracked separately: runtime-executed means a reviewer ran the example in a separate runtime, not in this app's runner; walkthrough-reviewed examples were checked without execution, and pending examples remain clearly marked. A deeper explanation or walkthrough review does not imply execution in every toolchain. See [CURRICULUM_COVERAGE.md](CURRICULUM_COVERAGE.md) for the current batches and remaining work.

Every one of the 1,246 learner-facing course records has a lesson-scoped recall-before-explanation prompt, an own-words prompt, and recall, trace, and transfer variants in the existing spaced-review scheduler. The interface shows lesson completion, recall, coding practice, teach-back, and later review as separate learner evidence. The current curriculum audit marks 100 records **recall-ready**, 0 fully **retention-ready**, and 1,146 as needing core content work. The 100 recall-ready records still need a reviewer-approved alternate transfer example and rubric; 224 assessment-only records also need standalone explanations and applied coding practice. Recall-ready requires evidence for a plain-language model, a worked example and trace, edge cases, trade-offs, reviewed examples, practice, and recall steps. A prompt or learner progress record alone cannot make a lesson retention-ready. See [CURRICULUM_COVERAGE.md](CURRICULUM_COVERAGE.md) for the readiness rules and gaps. These local records remain in this browser and do not provide account sync.

Practice prompts and diagnostics are filtered to the selected language by default; the 16 added tracks have their own prediction, debugging, and design prompts linked to their lessons. For walkthrough-only tracks, the diagnostic exercise plan links to language-specific course exercises and clearly states that the work is not executed by this app. The supplemental Study Library contains cross-language topics on foundations, algorithms, testing, debugging, security, architecture, delivery, and professional work. New curriculum modules register through a shared catalog function rather than requiring changes to the interface.

Track progress counts required lesson completion, every coding practice task, configured runtime checks, every project checkpoint, and the final capstone's code evidence plus self-review. For external-tool tracks, code verification is learner-reported and labeled as such. Completion remains below 100% while any required item or mapped curriculum gap remains. Optional shared foundations and Study Library work do not replace or block the selected language path.

The searchable glossary opens on the selected language and includes that track's actual terms plus shared concepts. Lesson links stay within the selected track. Choosing all-track terms is an optional supplemental view. Entries provide a plain-language definition, aliases where relevant, language, level, distinctions between similar ideas, and links to lessons where terms appear.

This is a broad, staged curriculum rather than an exhaustive reference to every language feature, library, framework, tool version, or specialist domain. Use official documentation and further project work to deepen topics beyond the lessons provided.

## Runtime availability

The local runner is configured for JavaScript (Node.js), TypeScript, and SQLite-backed SQL. It can also use Python 3, Rust, Go, Java, PHP, C, C++, C#, and Ruby when the corresponding local toolchain is installed. The runner reports what it detects when the server starts.

HTML, CSS, Bash, PowerShell, Kotlin, Swift, Dart, Scala, R, MATLAB, Lua, Perl, Haskell, Elixir, F#, and Objective-C are **walkthrough-only** in this project. Their Run controls are disabled, their lessons link to official documentation, and their setup guidance explains how to work with their own tools. No execution is claimed for these tracks. Swift and Objective-C platform development commonly requires Apple's macOS/Xcode toolchain; MATLAB may require a license.

The runner executes programs with the permissions of the account running the local server. Keep it local and only run code you trust. The runner has time and output limits but is not a hardened sandbox. Code-run requests are restricted to the course's configured localhost origin and port.

## Study tips

1. Start at the first lesson in your chosen language or use its syllabus to see the stages.
2. Read the explanation and predict what the example does before checking the walkthrough.
3. Try the practice task yourself; use the hint or official reference when you get stuck.
4. Check normal and boundary cases, then explain the behavior in your own words.
5. Use Practice and spaced Review to revisit ideas from the selected language instead of only rereading them.
6. Ask an AI assistant for an explanation or one hint at a time, verify suggestions, and explain the solution yourself.

The Practice and diagnostic views include prompts for all 28 tracks. Walkthrough-only tracks provide external exercise instructions and self-checks; they do not claim in-app execution or automated code scoring.

## Local setup

Use Node.js 22.13 or newer. In the project directory run:

```bash
npm ci
npm start
```

Open `http://127.0.0.1:4173`. If you use a different port, set `PORT` before starting the server and open the exact local origin it prints. `package-lock.json` is tracked so a clean checkout can install the locked dependencies with `npm ci`.

For development checks:

```bash
npm run typecheck
```

JavaScript syntax checks are also part of the GitHub Actions quality workflow. Local runner support for optional toolchains is detected at server startup; install a toolchain and restart `npm start` to update availability.

## Project layout

- `index.html`, `styles.css`, `app.js`: learning interface, course navigation, assessments, and browser-local progress.
- `server.js`: local static server and configured runtime API with an exact-origin check.
- `content.js`, `expanded-curriculum.js`, and `additional-language-curriculum.js`: shared glossary and existing course data.
- `professional-language-curriculum.js`: extensible catalog registration, the 16 added language tracks, and staged deeper explanations for their reviewed beginner and intermediate lessons.
- `deep-learning-curriculum.js`: modular deeper explanations for selected existing-track foundations and Ruby/C beginner lessons; saved lesson IDs remain unchanged.
- `curriculum-paths.js`: preserves lesson identity while adding required practice, progressive project checkpoints, capstone ordering, and per-track coverage maps, including depth-review status.
- `lesson-retention-curriculum.js`: maps every registered course record to recall prompts, language-specific practice, prerequisite/project links, separate readiness evidence, and audited content gaps; it extends the existing spaced-review bank.
- `CURRICULUM_COVERAGE.md`: per-track lesson, practice, checkpoint, glossary-term, execution-mode, capstone, and staged depth-review summary.
- `coding-foundations-curriculum.js`: optional shared zero-start lessons appended after every registered language course.
- `professional-language-practice.js`: language-specific Practice and diagnostic prompts for the 16 added tracks.
- `glossary-catalog.js` and `app-hardening.js`: glossary metadata and safe, keyboard-friendly lesson and catalog rendering.
- `study-library-content.js`, `extra-study-library-content.js`, and related study modules: cross-language study topics and practice paths.
- `exercises/` and the numbered reference folders: existing TypeScript practice and study material.
- `.github/workflows/quality.yml`: clean-checkout dependency installation, JavaScript syntax checks, and TypeScript typecheck.

## Progress storage and backup

Progress stays in the browser profile's `localStorage`, scoped to the exact site origin (scheme, host, and port). It is available only in that browser profile on that device; it is not an account, server save, or cloud sync. Existing `cc_*` keys are retained, so earlier lesson completion, per-track lesson positions, code and stdin drafts, study topics, practice answers, notes, reviews, diagnostics, challenge records, and capstone reflections remain readable. Each language keeps its own lesson position and language-specific lesson data.

The header shows **Saved on this device** after a successful save. Lesson code, input, notes, and reflections save as you work. If browser storage is unavailable or a saved value is malformed, the app reports it and preserves the unreadable value instead of silently replacing it. Valid portions of older data remain available where they can be recovered.

To move progress to another browser, open **Review → Progress & Backup** and choose **Export progress backup**. This downloads a timestamped, versioned JSON file. Keep it somewhere private: it may contain code drafts and personal notes. The file stores code as text and restore never runs it. Unreadable local values are left untouched and omitted from a new export, with a count shown in the interface.

To restore, choose **Merge with this browser** or **Replace this app's progress**, select the JSON file, review the confirmation, and confirm. Merge combines completed lesson/topic lists, combines newer timestamped records, and keeps drafts and settings already present in the destination browser. Replace removes only this app's `cc_*` and legacy study-progress keys, then restores the backup, including its selected language and settings. Both modes validate the entire file before making changes; malformed, unsupported, oversized, or incompatible backups leave stored progress unchanged. Version 1 backups from earlier releases remain supported.

There is no account or cloud synchronization in this local app. True cross-device sync would require a deployed backend API and database, authenticated user identities, authorization and transport security, server-side validation and abuse limits, privacy/retention controls, and a conflict-resolution strategy for edits made on multiple devices. A local JSON export is the supported way to move progress today.

## Codex project specialists

Project-scoped Codex profiles live in `.codex/agents/`. In a Codex session opened on this trusted repository, ask Codex to use a profile by name, such as “Use `language_example_reviewer` to verify the Rust examples in the changed lessons.” The profiles cover curriculum design, language example review, runner security, frontend accessibility, and read-only quality review. Their file ownership and coordination rules are in [AGENTS.md](AGENTS.md). The quality reviewer must not edit; choose read-only permission mode for the parent Codex session because a profile cannot override its sandbox. See the official [Codex subagents and custom agents guide](https://learn.chatgpt.com/docs/agent-configuration/subagents).
