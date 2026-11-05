# Polyglot Programming School

## Project architecture

This is a browser-based, data-driven course served locally by Node.js. `index.html` loads the curriculum and study data modules before `app.js`; `app.js` owns course selection, lesson navigation, practice, diagnostics, and browser-local learner state. The selected language has its own course and progress. Shared foundations and the Study Library are supplemental.

Curricula and practice prompts live in small JavaScript data modules. New language tracks register through `window.POLYGLOT_REGISTER_LANGUAGE_TRACK`; keep that extension point and the existing course data shape. `server.js` serves the site and optional local code runner. Learner code is untrusted and runs with the local server account's permissions; the runner is not a hardened sandbox.

## Key files

- `index.html`: page structure, navigation controls, and ordered script loading.
- `app.js`: application controller, selected-track behavior, progress persistence, lesson rendering, and runner client.
- `styles.css`: responsive visual styles, focus states, and layout.
- `server.js`: local HTTP server, runtime discovery, request validation, and process execution.
- `content.js`, `expanded-curriculum.js`, `additional-language-curriculum.js`, and the other `*-curriculum.js` modules: shared and language-specific course content.
- `professional-language-curriculum.js`: extensible registration for the 16 added tracks.
- `professional-language-practice.js`, `additional-language-practice.js`, and `glossary-catalog.js`: track-specific practice, glossary metadata, and lesson links.
- `lesson-retention-curriculum.js`: derives lesson recall prompts, retention readiness, language-specific practice links, and course-path relationships from registered curriculum data; it decorates existing content without changing lesson IDs or course registration.
- `coding-foundations-curriculum.js` and `study-library*.js`: supplemental shared foundations and cross-language study material.
- `package.json`: local commands and toolchain requirements.
- `.github/workflows/quality.yml`: clean-checkout install, JavaScript syntax checks, and TypeScript exercise typecheck.
- `.codex/agents/*.toml`: project-scoped Codex specialist profiles.

## Local commands

Use Node.js 22.13 or newer. From the repository root:

```bash
npm ci
npm start
npm run typecheck
```

The app opens at `http://127.0.0.1:4173`. `npm start` prints detected optional runtimes. For JavaScript syntax validation, follow the file list and `node --check` loop in `.github/workflows/quality.yml`.

## Specialist agents

In a Codex session opened on this trusted project, ask Codex to use a profile by its name, for example: “Use `curriculum_specialist` to audit the Python beginner-to-advanced sequence.” Profiles are discovered from `.codex/agents/`; no global Codex configuration is needed.

- `curriculum_specialist`: authors and audits ordered, language-specific lessons, practice, mastery work, and glossary coverage in curriculum data modules.
- `language_example_reviewer`: checks examples for language/version accuracy and expected behavior; reports how each claim was verified and flags uncertainty.
- `runner_security_specialist`: owns `server.js` and reviews runtime detection, request handling, process execution, limits, temporary files, and security implications.
- `frontend_accessibility_specialist`: owns `index.html`, `app.js`, and `styles.css`; preserves track selection and per-language progress while checking keyboard and mobile use.
- `quality_reviewer`: read-only review of diffs for regressions, coverage gaps, unsafe HTML, runner risks, and verification gaps, with file and line references.

## Coordination and change safety

The coordinator assigns one writing owner at a time. Do not run parallel agents that edit overlapping files. Parallelize only independent read-only investigation; when scopes intersect, designate one owner and ask the other specialist for findings only. Curriculum work belongs in data modules, not the UI. Runner changes belong in `server.js`; coordinate any required `app.js` request-contract change with the frontend owner. Preserve existing localStorage keys and per-track progress when changing course behavior. Escape dynamic lesson and glossary content before inserting it into HTML. State which examples are runnable and which only have walkthroughs.

The quality reviewer must not edit files. A profile cannot change the parent sandbox. To enforce read-only access technically, start or switch the parent Codex session to read-only permission mode before asking it to run `quality_reviewer`.

Use existing project checks where appropriate. Do not add tests or dependencies unless the task calls for them. Never describe the local code runner as a hardened sandbox.
