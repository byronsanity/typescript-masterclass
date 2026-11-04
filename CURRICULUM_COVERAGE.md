# Curriculum coverage audit

This snapshot is derived from the registered lesson and glossary data by `curriculum-paths.js`. It reports the content currently present; it is not an exhaustive catalog of every language feature and does not guarantee professional mastery.

## What the counts mean

- **Instructional lessons** counts each language-specific authored lesson, including its final capstone, and excludes generated project checkpoints and optional shared foundations.
- **Lessons with coding practice** counts authored lessons with a linked, language-specific practice task. Walkthrough tracks use an external-tool acceptance review that the learner records; the app does not execute or independently grade those programs.
- **Project checkpoints** are inserted after each pair of instructional lessons before the final capstone. Each links to the two preceding lessons, includes project acceptance criteria, and points forward to the capstone. Its editor can continue from the prior checkpoint's saved code.
- **Key terms** counts distinct track glossary terms linked to at least one required lesson. It is a useful course vocabulary map, not an exhaustive dictionary.
- **Coverage audit** verifies that each required lesson has a named outcome, starter/example, and coding practice; each checkpoint has two lesson links and acceptance criteria; required outcome domains are mapped; terms link to lessons; and a capstone is present as the last required lesson. It does not compile every example in every possible toolchain.

## Track-by-track map

| Track | Instructional lessons | Lessons with coding practice | Project checkpoints | Key terms | Verification mode | Final capstone | Coverage audit |
|---|---:|---:|---:|---:|---|---|---|
| TypeScript | 49 | 49 | 24 | 35 | Local runner when toolchain is available | Portfolio: a typed workflow engine | Pass |
| Python | 43 | 43 | 21 | 34 | Local runner when toolchain is available | Portfolio: a resilient async ingestion pipeline | Pass |
| SQL | 41 | 41 | 20 | 28 | SQLite local runner | Portfolio: a concurrent booking and audit system | Pass |
| Rust | 44 | 44 | 21 | 39 | Local runner when toolchain is available | Portfolio: a bounded concurrent job runtime | Pass |
| Go | 44 | 44 | 21 | 31 | Local runner when toolchain is available | Portfolio: a resilient aggregation API | Pass |
| JavaScript | 44 | 44 | 21 | 32 | Node.js local runner | Portfolio: an accessible offline search workspace | Pass |
| Java | 45 | 45 | 22 | 31 | Local runner when toolchain is available | Portfolio: an asynchronous report service | Pass |
| PHP | 45 | 45 | 22 | 26 | Local runner when toolchain is available | Portfolio: a tenant-safe payment workflow | Pass |
| C++ | 45 | 45 | 22 | 31 | Local runner when toolchain is available | Portfolio: a stable C++ event-processing library | Pass |
| C# | 43 | 43 | 21 | 28 | Local runner when toolchain is available | Portfolio: a bounded streaming import service | Pass |
| Ruby | 31 | 31 | 15 | 20 | Local runner when toolchain is available | Capstone: Design a tested Ruby summary helper | Pass |
| C | 31 | 31 | 15 | 21 | Local runner when toolchain is available | Capstone: Design a tested C native helper | Pass |
| HTML | 12 | 12 | 5 | 27 | External tools; learner-reported | Capstone: publish a neighborhood guide | Pass |
| CSS | 12 | 12 | 5 | 23 | External tools; learner-reported | Capstone: build a responsive component system | Pass |
| Bash | 12 | 12 | 5 | 26 | External tools; learner-reported | Capstone: implement a verified backup CLI | Pass |
| PowerShell | 12 | 12 | 5 | 27 | External tools; learner-reported | Capstone: build an inventory reporting module | Pass |
| Kotlin | 12 | 12 | 5 | 31 | External tools; learner-reported | Capstone: create a testable catalog service | Pass |
| Swift | 12 | 12 | 5 | 28 | External tools; learner-reported | Capstone: build a typed asynchronous client | Pass |
| Dart | 12 | 12 | 5 | 26 | External tools; learner-reported | Capstone: design a repository-backed feature | Pass |
| Scala | 12 | 12 | 5 | 29 | External tools; learner-reported | Capstone: build a typed event service | Pass |
| R | 12 | 12 | 5 | 26 | External tools; learner-reported | Capstone: deliver a defensible analysis | Pass |
| MATLAB | 12 | 12 | 5 | 24 | External tools; learner-reported | Capstone: analyze a measured signal | Pass |
| Lua | 12 | 12 | 5 | 25 | External tools; learner-reported | Capstone: create a narrow plugin API | Pass |
| Perl | 12 | 12 | 5 | 29 | External tools; learner-reported | Capstone: build a robust log CLI | Pass |
| Haskell | 12 | 12 | 5 | 30 | External tools; learner-reported | Capstone: parse data with explicit errors | Pass |
| Elixir | 12 | 12 | 5 | 27 | External tools; learner-reported | Capstone: process events with OTP | Pass |
| F# | 12 | 12 | 5 | 28 | External tools; learner-reported | Capstone: process data with explicit results | Pass |
| Objective-C | 12 | 12 | 5 | 27 | External tools; learner-reported | Capstone: design a safe data library | Pass |

## Required completion evidence

A track reaches 100% only when every required lesson is marked complete, every lesson's coding task evidence matches the learner's current code, configured runtime tests pass, every generated checkpoint is complete, the capstone coding evidence is current, and the capstone self-review is complete. The self-review requires at least 10/12 points, nonzero correctness and testing ratings, and written design-decision, failure, and next-step notes. A course with missing curriculum mappings also stays below 100% until the mapping is repaired.

For the 16 walkthrough tracks, the external verification record is explicitly learner-reported. It proves that the learner recorded a check against the listed acceptance criteria; it is not proof that this app executed the program. The 12 tracks with local runner support still depend on toolchain availability and the configured checks described in the README.

The current audit found no missing required lesson outcomes, coding practice links, outcome domains, checkpoint links, glossary lesson links, or final capstones in the 28 registered tracks. This is a structural coverage result, not a claim that every possible term or edge case is covered or that every example has been compiled by every language version.
