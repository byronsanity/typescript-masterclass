# Polyglot Programming School

The project also includes a 40-topic cross-language Study Library for problem solving, tools, data structures and algorithms, programming styles, testing, debugging, networks, security, architecture, performance, and software delivery. Each topic has a plain-language explanation, key vocabulary, a worked example, a practice prompt, and a stretch challenge. Its algorithms path progresses from complexity and recursion through search, trees, graphs, and design strategies.

An interactive, browser-based course for learning programming by reading, predicting, writing, running, and explaining code. All ten tracks start from zero and build through foundations, core skills, advanced practice, mastery projects, and a dedicated mastery and specialization stage. The course includes 273 instructional lessons, 50 stage reviews, 916 guided exercise checks, 20 multi-skill capstones, and a 40-topic cross-language Study Library.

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

The final project lessons combine several skills into one task. Projects include a TypeScript task board, tested Python task CLI, SQL retail analytics schema, Rust inventory manager, Go concurrent job service, JavaScript browser task board, Java library lending system, secure PHP task service, C++ inventory manager, and C# expense tracker. They ask learners to handle validation and failure paths, not just produce a happy-path example.

Each track includes specialist mastery lessons and an independent stage review. Topics include type-level API contracts and inferred plugin registries, structured Python tasks and async stream lifetimes, SQL indexes and optimistic concurrency, Rust thread-safety and pinned futures, Go shutdown and bounded retries, cancellation-safe JavaScript search and prototype-safe configuration, Java memory visibility and future composition, PHP tenant isolation and transactional outboxes, C++ exception guarantees and stable library boundaries, and C# backpressure and asynchronous streams. A further portfolio capstone for every language asks learners to integrate multiple concepts into a system with documented decisions, failure behavior, and tests: a TypeScript workflow engine, Python ingestion pipeline, SQL booking ledger, Rust job runtime, Go aggregation API, JavaScript offline search workspace, Java report service, PHP payment workflow, C++ event-processing library, and C# streaming importer.

## How to study

1. Start at **Start here: how programs work** in any track; no coding experience is assumed.
2. Read the explanation and worked example. Predict what it will do before you run it.
3. Complete the starter exercise yourself. Open hints only when you need them.
4. Run the lesson, examine the feedback, and explain the choices you made in your own words.
5. Change an input or add a test case. Then try the same idea in a small project of your own.

Use an AI assistant as a tutor: ask it to explain an error, give one hint at a time, or ask you questions about your approach. Try not to accept a complete solution before you have made an attempt.

The header's **Study Library** also provides 40 guided topics on cross-language programming skills, with searchable levels, worked examples, self-check questions, challenges, and saved review progress. Its algorithms path moves from growth analysis to recursion, stacks and queues, search and sorting, hash tables, trees, graphs, and algorithm design strategies.

## Curriculum scope

The curriculum aims to take a learner from no programming experience to independent advanced project work in each track. It covers the language fundamentals, standard practices, and important systems ideas, but no finite course can contain every library, framework, implementation detail, version change, or specialist domain. Use the mastery projects to identify what you can build independently and where to continue with the language and tool documentation.

## Running the project

Use Node.js 22.13 or newer. Install the project's local dependencies once, then start the course server:

```bash
npm install
npm start
```

Open `http://127.0.0.1:4173` in your browser. The local server provides actual Node.js and TypeScript execution plus SQLite-backed SQL practice. It detects Python, Rust, Go, Java, PHP, C++, and the .NET SDK on your computer and uses their native toolchains when installed. The course displays setup guidance and keeps source checks available when a toolchain is missing. SQL runs in a fresh temporary database seeded with the sample `learners` table; changes are discarded after each run.

Runnable lessons include compiler/runtime checks. Every language has a recall checkpoint at each available stage. The original runnable capstones group work into core behavior, edge cases, and test/hardening phases, with acceptance checks for success and failure behavior when the language toolchain is installed. The ten portfolio capstones use phased source reviews for broader system designs; learners build and test those projects in their own repositories.

The runner executes code on your computer under your Windows account. Keep it local, and only run code you trust. Lesson programs have time and output limits, but this is a learning runner rather than a hardened sandbox.

## Project layout

- `index.html`, `styles.css`, `app.js` — learning workspace, curriculum navigation, assessments, and progress.
- `server.js` — local compiler/runtime API and static course server.
- `content.js` — original course lessons and shared glossary.
- `expanded-curriculum.js` — staged courses, runtime setup, reviews, and capstone tasks for all ten tracks.
- `comprehensive-curriculum.js` — step-by-step explanations, worked examples, guided exercises, common mistakes, stretch challenges, and recall prompts.
- `01-Beginner-Foundations/` through `05-Comprehensive-Reviewer-And-Master-Exam/` — TypeScript reference notes and reviewer material.
- `exercises/` — TypeScript practice files.

The course list, syllabus, lesson navigation, and completion progress are generated from the curriculum data. Learner progress is stored in browser `localStorage`.

- `study-library.js` adds the searchable cross-language study topics and learner review progress.
- `study-library-content.js` contains the additional guided modules on programming styles, runtime memory, networking, accessibility, containers, distributed systems, algorithm correctness, reliability, and the algorithms learning path.
- `track-labs.js` adds one language-specific mastery lab to each course and includes a review question for each new lab.
- `mastery-curriculum.js` adds the fifth-stage advanced challenges and independent review to every language track.
- `portfolio-curriculum.js` adds one integrated, staged portfolio capstone to every language track and extends its mastery review.

## TypeScript reference files

Install dependencies and use the available TypeScript checks when working on the TypeScript exercises:

```bash
npm install
npm run typecheck
```
