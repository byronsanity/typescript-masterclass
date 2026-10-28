# Polyglot Programming School

The project also includes a 176-topic cross-language Study Library for programming foundations, tools, data structures and algorithms, programming styles, testing, debugging, networks, security, architecture, performance, software delivery, and effective use of AI as a programming tutor. One hundred added topics span beginner through expert levels, including zero-start coding concepts, language and service design, concurrency, distributed systems, reliability, privacy, and technical leadership. Every topic has a plain-language explanation, vocabulary, a worked example, practice, and a stretch challenge. Security lessons also link to primary OWASP and NIST references. Its algorithms path progresses from complexity and recursion through search, trees, graphs, and design strategies.

An interactive, browser-based course for learning programming by reading, predicting, writing, running, and explaining code. All twelve tracks start from zero and build through foundations, core skills, advanced practice, and mastery projects. The course includes 2,595 instructional lessons, 118 stage reviews, 1,548 guided exercise checks, 12 portfolio capstones, a 176-topic cross-language Study Library, and 96 Socratic practice prompts across twelve languages.

Every track begins with **Coding Foundations: Start from Zero**, an eight-lesson path for learners with no programming experience. It teaches what programs do, how to plan a solution, save and run code, trace values, distinguish error types, test boundaries, debug from evidence, and use help or AI as a tutor. Each language track also includes all 176 guided Study Library lessons in its beginner, intermediate, advanced, or expert stage. Every Study Library lesson has a learning goal, vocabulary, explanation, worked example, trace, common pitfall, practice prompt, stretch challenge, and recall check. The language editor is an optional scratchpad; its output is not graded, and only the recall check records progress. Lesson counts below include the eight Coding Foundations topics and exclude stage review checkpoints.

| Language track | Instructional topics |
| --- | ---: |
| TypeScript | 222 |
| Python 3 | 216 |
| SQL | 214 |
| Rust | 217 |
| Go | 217 |
| JavaScript | 217 |
| Java | 218 |
| PHP | 218 |
| C++ | 218 |
| C# | 216 |
| Ruby | 211 |
| C | 211 |

- **TypeScript** — programming foundations, type modeling, narrowing, generics, type-level programming, project tooling, runtime validation, and API design.
- **Python 3** — syntax, collections, functions, errors, files, modules, testing, iteration, typing, async I/O, performance, and secure coding.
- **SQL** — reading and shaping data, NULL and conditional logic, schema constraints, joins, subqueries, window functions, transactions, indexes, and data modeling.
- **Rust** — syntax, control flow, ownership, borrowing, lifetimes, enums, errors, traits, iterators, Cargo, concurrency, unsafe boundaries, and performance.
- **Go** — language fundamentals, collections, methods, interfaces, errors, packages, tests, goroutines, channels, context, HTTP, JSON, and profiling.
- **JavaScript** — language foundations, functions, closures, objects, browser APIs, async programming, modules, testing, Node.js, performance, and security.
- **Java** — methods, classes, interfaces, collections, generics, exceptions, files, testing, concurrency, JVM performance, and a library lending project.
- **PHP** — typed functions, arrays, OOP, Composer, web requests, sessions, CSRF, PDO, prepared statements, testing, and a secure task service.
- **C++** — types, functions, references, lifetime, RAII, smart pointers, STL, templates, concepts, concurrency, profiling, and an inventory manager.
- **C#** — methods, nullable types, classes, records, generics, LINQ, async HTTP, dependency injection, tests, and an expense tracker.
- **Ruby** — expressive syntax, collections and Enumerable, blocks, classes and modules, Minitest, JSON validation, threads, packaging, and command-line design.
- **C** — compilation, types and control flow, arrays, pointers, strings, allocation and ownership, checked arithmetic, sanitizers, fuzzing, and native API design.

The final project lessons combine several skills into one task. Projects include a TypeScript task board, tested Python task CLI, SQL retail analytics schema, Rust inventory manager, Go concurrent job service, JavaScript browser task board, Java library lending system, secure PHP task service, C++ inventory manager, C# expense tracker, tested Ruby summary helper, and a tested C native helper. They ask learners to handle validation and failure paths, not just produce a happy-path example.

The ten original language tracks also include specialist mastery lessons, an independent stage review, dedicated debugging, testing, and refactoring practica, data-structure and graph labs, and a dynamic-programming lab. Ruby and C include their own language-specific stages, reviews, runnable exercises, and capstones. Students implement hash-based duplicate detection, then use breadth-first search to find shortest paths in unweighted directed graphs; checks cover path choice, cycles, unreachable targets, and zero-edge paths. The dynamic-programming lab builds a minimum-coin-change solver from its recurrence and base state, including a case where greedy choice fails; SQL learners use a recursive CTE and learn its performance limits. The earlier algorithm lab compares a correct quadratic baseline with a one-pass set or map solution and asks students to explain time and memory costs. The test-writing lab starts with a failing boundary test, then asks students to add cases and repair the rule. The refactoring lab teaches learners to consolidate duplicated rules while preserving public behavior. The ten original portfolio projects run acceptance cases for valid behavior, boundaries, and rejection or failure behavior when the toolchain is installed. Portfolio entries include a 12-point self-review rubric for correctness, tests, reliability and security, and delivery. The original projects are a TypeScript workflow engine, Python ingestion pipeline, SQL booking ledger, Rust job runtime, Go aggregation API, JavaScript offline search workspace, Java report service, PHP payment workflow, C++ event-processing library, and C# streaming importer.

The **Practice** button opens a Socratic drill for every language. Each track has eight prompts: two scenario variants at beginner, intermediate, advanced, and mastery levels, grouped into four tagged skills. The questions cover output prediction, debugging, and design. Learners write a short reason before checking an answer, receive feedback tied to the selected misconception, reveal hints one at a time, and jump to the related course lesson. After attempting a prediction, they can run its complete example with the local language toolchain and compare their answer with the expected and actual output. Solved prompts and written reasoning are saved in that browser.

The **Study plan** button offers an eight-question diagnostic for the selected language, spanning all four levels. It explains each answer, groups missed prompts by skill, and links the learner to related lessons in prerequisite order. Its hands-on coding check also links to four real course exercises from introductory through mastery levels; the workspace applies the same task checks and any configured local runtime checks. Coding evidence updates as each exercise is attempted and can be revisited from the diagnostic. Results are saved locally; the diagnostic is a guide for choosing what to study, not a grade or credential.

The **Review** button adds a skill-level spaced-recall schedule. A first correct answer comes back after one day; later successful recalls extend the interval through 3, 7, 14, 30, 60, 90, 180, and 365 days. A missed answer resets the concept and schedules another try the next day. Each due review selects the alternate question scenario for that skill, so learners need to transfer the idea instead of repeating a memorized answer. The dashboard shows due skills, upcoming reviews, per-language retention, and a skill map that separates recall, implementation, and runnable test evidence. **Curriculum coverage and evidence** links documented learning outcomes to lesson checks, maps tagged Practice skills to coding exercises, and shows each track capstone progress; it reports course and saved-work evidence, not a mastery credential. The **Guided learning path** shows unit progress, lesson outcomes, and recommended lead-ins; it prioritizes due spaced reviews, missed diagnostic skills not yet revisited, and then the earliest incomplete lesson. Every lesson remains available for exploration. The searchable **Complete course map** lists every lesson across the twelve tracks with completion and saved code-check status, and links directly to each lesson. Choose **Try independently** on a coding lesson to make a plan, solve it in a blank editor, unlock hints after the first attempt, and record a debugging reflection before retrying a failure. Independent challenge code, attempts, and evidence are stored separately from guided lesson progress; use **Resume challenge** or **Review challenge** to return to saved work. The 40 tagged recall skills in the original ten tracks link to course exercises with 91 language-specific behavior cases. Ruby and C add eight tagged skills and 22 runnable behavior cases, bringing the course to 48 skills across twelve tracks. An additional 24 checks cover ten core function, control-flow, array, and SQL lessons; all twelve first-program lessons have runtime checks. Across the course there are 1,548 guided task checks. Cases include normal, boundary, empty, invalid, and failure behavior where they fit. A failed run displays its expected result, actual output or compiler error, and a focused next-step hint. Passing lesson code checks records implementation evidence; behavior check results are tracked separately against the saved code version. These checks run through the local language toolchain, so a compiler or runtime must be installed for that language. Editing code marks saved evidence stale until the learner reruns the checks. Previously solved prompts receive an initial one-day review when the schedule is first opened. Schedules and code evidence are saved in local browser storage; no account or notification permission is needed.

After completing a portfolio capstone, learners can explain key decisions and failure evidence, assess all four dimensions of the existing 12-point rubric, and save a next-step reflection. The score only counts as meeting the target when it reaches 10 with nonzero correctness and testing evidence.

Every lesson also has an optional **Learning notebook** for teach-back explanations, questions or edge cases, and self-rated confidence. Notes save automatically in the current browser and appear as reflection evidence in the course map. The Review dashboard can export a JSON progress backup containing local course work, Study Library progress, notes, challenge evidence, and code drafts. Import merges completed work and newer timestamped records, fills missing drafts, and keeps the current browser's course, theme, sound, and lesson-position settings. Backups are local files and may contain personal notes or code; store them privately.

The Review dashboard also includes a **Portfolio builder** for the twelve language capstones. A project unlocks after its source tasks and runtime acceptance checks pass for the saved code version. Students can add a project summary and optional name, then download a Markdown report or a ZIP containing the README, source file, and machine-readable course evidence. The report includes saved self-review scores and design reflections, and clearly distinguishes course-runner checks from peer review, deployment, and certification. Portfolio summaries save locally and are included in progress backups.

## How to study

1. Start with **Coding Foundations: Start from Zero** in any track; no coding experience is assumed.
2. Read the explanation and worked example. Predict what it will do before you run it.
3. Complete the starter exercise yourself. Open hints only when you need them.
4. Run the lesson, examine the feedback, and use the Learning notebook to explain the choices you made in your own words.
5. Change an input or add a test case. Then try the same idea in a small project of your own.
6. Use **Practice** to predict behavior and explain your reasoning before checking. Open the linked lesson if a question exposes a gap.
7. Use **Review** when the header shows a due count. Try recalling the idea before opening the lesson; correct answers earn longer gaps, while missed ideas return sooner.
8. Check the **Skill map** to find topics you have not practiced, are still working on, or can recall after longer gaps. Try both question scenarios before treating a concept as well covered.

Use an AI assistant as a tutor: ask it to explain an error, give one hint at a time, or ask you questions about your approach. Try not to accept a complete solution before you have made an attempt.

The header's **Study Library** also provides 176 guided topics on cross-language programming skills, with searchable levels, worked examples, self-check questions, challenges, and saved review progress. Its 25 new beginner topics strengthen core coding and tool skills; the intermediate topics develop dependable APIs, data handling, testing, and delivery; advanced topics address concurrency, distributed workflows, performance, and resilience; expert topics cover architecture, data governance, reliability strategy, and professional practice. Its eight-topic **Testing & Verification Mastery Path** moves from first assertions and boundary cases through test-driven development, test isolation, integration and contract testing, property-based tests, mutation testing, fuzzing, and reliable async checks in continuous integration. The eight-topic **AI as a Programming Tutor Path** shows learners how to plan before asking for help, request hints, trace and test suggestions, check official documentation, debug with evidence, review security, and explain their own solutions. The eight-topic **Git and Collaboration Mastery Path** progresses from the working tree and staging area through focused history, branches, reviews, conflict recovery, safe undo, and release tags. The ten-topic **Secure Software Engineering Path** takes learners from threat models through validation, injection prevention, authorization, sessions, password storage, dependency and secret handling, privacy, resource limits, and vulnerability response. Security lessons link to primary guidance so learners can check details and continue studying. The algorithms path moves from growth analysis to recursion, stacks and queues, search and sorting, hash tables, trees, graphs, and algorithm design strategies. Advanced team-workflow topics add CI quality gates, deployment and rollback drills, and incident runbooks.

## Curriculum scope

The curriculum aims to take a learner from no programming experience to independent advanced project work in each track. It covers the language fundamentals, standard practices, and important systems ideas, but no finite course can contain every library, framework, implementation detail, version change, or specialist domain. Use the mastery projects to identify what you can build independently and where to continue with the language and tool documentation.

## Running the project

Use Node.js 22.13 or newer. Install the project's local dependencies once, then start the course server:

```bash
npm install
npm start
```

Open `http://127.0.0.1:4173` in your browser. The local server provides actual Node.js and TypeScript execution plus SQLite-backed SQL practice. It detects Python, Rust, Go, Java, PHP, Ruby, C, C++, and the .NET SDK on your computer and uses their native toolchains when installed. Ruby runs with the ruby command; C compiles with GCC or Clang. The course displays setup guidance and keeps source checks available when a toolchain is missing. SQL runs in a fresh temporary database seeded with the sample `learners` table; changes are discarded after each run.

Runnable lessons include compiler/runtime checks. Every language has a recall checkpoint at each available stage. The ten original portfolio capstones combine phased source review with runtime acceptance checks for success, boundary, and failure behavior when the language toolchain is installed. Ruby and C capstones use their own guided tasks and runtime cases. SQL acceptance cases exercise database constraints in a fresh in-memory database. Portfolio work also uses a mastery rubric with explicit evidence requirements for tests, security, operations, and release readiness.

GitHub Actions checks curriculum and runner JavaScript syntax and runs the repository's TypeScript exercise typecheck on pushes and pull requests to `main`. The learner-facing language acceptance checks run locally through the course server and use only toolchains installed on the learner's computer.

The runner executes code on your computer under your Windows account. Keep it local, and only run code you trust. Lesson programs have time and output limits, but this is a learning runner rather than a hardened sandbox.

## Project layout

- `index.html`, `styles.css`, `app.js` — learning workspace, curriculum navigation, assessments, and progress.
- `server.js` — local compiler/runtime API and static course server.
- `content.js` — original course lessons and shared glossary.
- `expanded-curriculum.js` — staged courses, runtime setup, reviews, and capstone tasks for the original ten tracks.
- `additional-language-curriculum.js` — Ruby and C curricula with 27 language-specific topics per track and runnable exercises.
- `coding-foundations-curriculum.js` — eight plain-language lessons at the beginning of every track for students starting from zero.
- `comprehensive-curriculum.js` — step-by-step explanations, worked examples, guided exercises, common mistakes, stretch challenges, and recall prompts.
- `01-Beginner-Foundations/` through `05-Comprehensive-Reviewer-And-Master-Exam/` — TypeScript reference notes and reviewer material.
- `exercises/` — TypeScript practice files.

The course list, syllabus, lesson navigation, and completion progress are generated from the curriculum data. Learner progress is stored in browser `localStorage`.

- `study-library.js` adds the searchable cross-language study topics and learner review progress.
- `study-library-content.js` contains the additional guided modules on programming styles, runtime memory, networking, accessibility, containers, distributed systems, algorithm correctness, reliability, and the algorithms learning path.
- `extra-study-library-content.js` adds 100 cross-language topics, with 25 each at beginner, intermediate, advanced, and expert levels.
- `testing-mastery-content.js` adds the eight-step cross-language Testing & Verification Mastery Path.
- `track-labs.js` adds one language-specific mastery lab to each of the original ten courses and includes a review question for each new lab.
- `mastery-curriculum.js` adds fifth-stage advanced challenges and independent review to the original ten language tracks.
- `portfolio-curriculum.js` adds one integrated, staged portfolio capstone to each of the original ten language tracks and extends its mastery review.
- `portfolio-verification.js` attaches runnable acceptance cases and a 12-point mastery rubric to each original portfolio capstone.
- `debugging-curriculum.js` adds an intentionally broken program and regression-focused debugging practicum to the original ten language tracks.
- `testing-practicum-curriculum.js` adds a language-specific test-writing lab and review to the original ten tracks, with native runtime checks for boundary and invalid inputs.
- `refactoring-practicum-curriculum.js` adds a language-specific safe-refactoring lab and review to the original ten tracks, with native checks that compare behavior before and after restructuring.
- `algorithm-practicum-curriculum.js` adds an executable data-structure and complexity exercise to the original ten tracks, using sets/maps or a SQL window query.
- `graph-practicum-curriculum.js` adds a runnable breadth-first shortest-path exercise to the original ten tracks, with queue/cycle cases and a recursive CTE exercise for SQL.
- `dynamic-programming-practicum-curriculum.js` adds minimum coin change to the original ten tracks, including unreachable totals, a greedy counterexample, runtime checks, and a recursive CTE version for SQL.
- `professional-practice-content.js` adds hands-on Git collaboration, CI, deployment, rollback, and incident-response topics to the Study Library.
- `ai-programming-practice-content.js` adds an eight-topic path for using AI as a tutor while keeping the learner responsible for planning, verification, security review, and teach-back.
- `git-mastery-content.js` adds repository fundamentals, focused staging, useful history, branches, safe recovery, and release tagging to the Git mastery path; existing review and conflict lessons complete its eight steps.
- `secure-software-content.js` adds nine guided security lessons; paired with the existing privacy lesson, they form a ten-step secure software path with OWASP and NIST references.
- `language-topic-curriculum.js` adds all 176 guided Study Library topics to every language track, with per-topic recall checks and optional language scratchpads.
- `additional-language-practice.js` adds eight Socratic questions and four tagged skills each for Ruby and C.
- `socratic-practice-content.js` contains the original 80 language-specific prompts; Ruby and C add 16 more.
- `skill-runtime-checks.js` connects the original 40 tagged skills to executable normal, boundary, empty, and failure checks; Ruby and C provide their runtime checks in their language lessons.
- `.github/workflows/quality.yml` checks JavaScript syntax and runs the TypeScript exercise typecheck on GitHub Actions.

## TypeScript reference files

Install dependencies and use the available TypeScript checks when working on the TypeScript exercises:

```bash
npm install
npm run typecheck
```
