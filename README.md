# 🌐 Codecademy Polyglot — Interactive Coding Platform

> **Learn programming languages step-by-step with real-time task validation, interactive 3-pane split workspace, and comprehensive terminology encyclopedia.**

A recreation of the iconic **Codecademy** learning environment with exhaustive multi-unit professional tracks:
- 📘 **Learn TypeScript** (6 Units, 15 Lessons) — Static typing, top/bottom types (`unknown`, `never`), tuples, readonly arrays, interfaces, structural subtyping, function overloads, discriminated unions, generic constraints & standard utility types (`Partial`, `Pick`, `Omit`).
- 🐍 **Learn Python 3** (6 Units, 12 Lessons) — Variables, dynamic types, slicing, hash dictionaries, branch logic, `enumerate` loops, default parameters, `*args`/`**kwargs`, list & dict comprehensions, OOP & dunder methods (`__init__`, `__len__`, `__str__`).
- 🟨 **Learn JavaScript** (6 Units, 12 Lessons) — Modern ES6+, `let`/`const`, arrow functions, `map`/`filter`/`reduce` pipelines, destructuring, rest/spread, closures & lexical scope, promises & `async`/`await`, ES6 classes & module exports.
- 🗄️ **Learn SQL** (6 Units, 11 Lessons) — `SELECT` & `WHERE`, logical operators (`AND`/`OR`/`IN`), sorting (`ORDER BY`) & pagination (`LIMIT`), aggregate metrics (`COUNT`/`AVG`/`SUM`), `GROUP BY`, `INNER JOIN` table relations, Common Table Expressions (`WITH`), and `CREATE TABLE` DDL constraints.
- 🦀 **Learn Rust** (5 Units, 9 Lessons) — Mutability (`let mut`), move semantics & cloning, structs & associated `impl` methods, exhaustive `match` branching, `Result<T, E>` error propagation with `?`, and traits.
- 🦫 **Learn Go** (5 Units, 9 Lessons) — Short variable declaration `:=`, dynamic slices & `append()`, hash maps with existence checks, implicit interface satisfaction, explicit error returns & `defer`, goroutines & typed channels.

---

## 💻 The Codecademy 3-Pane Learning Architecture

```
┌─────────────────────────────────┬──────────────────────────────────┬─────────────────────────────┐
│ 1. INSTRUCTIONS PANE            │ 2. CODE EDITOR PANE              │ 3. LIVE TERMINAL PANE       │
│                                 │                                  │                             │
│ • Concept explanation & syntax  │ • Multi-language code editor     │ • macOS / Unix header dots  │
│ • Step-by-step task checklist:  │ • Line numbers gutter            │ • Shell prompt ($ ts-node)  │
│   [✓] 1. Declare variable ...   │ • Tab key (2-space indent)       │ • Live stdout output        │
│   [✓] 2. Format output ...      │ • [▶ Run] (Ctrl + Enter)         │ • Automated test evaluator  │
│ • "Stuck? Get a hint" drawer    │ • [↺ Reset] / [📋 Copy]          │ • Real-time task feedback   │
│ • [◀ Back] [Next ▶] navigation  │                                  │ • Confetti celebration      │
└─────────────────────────────────┴──────────────────────────────────┴─────────────────────────────┘
```

---

## 🌟 Key Platform Features

1. **Step-by-Step Task Checklist (Codecademy Core)**:
   - Each lesson breaks down instructions into clear, numbered tasks.
   - The test engine evaluates your code and execution output automatically.
   - Tasks turn from gray circles into animated green checkmarks (`✓`) as you satisfy each condition.
   - When all tasks pass, celebratory confetti bursts across the screen, a victory chime sounds, and the `Next ▶` button pulses ready.

2. **Full Codecademy Syllabus & Curriculum Drawer**:
   - Click `☰ Syllabus` in the top header to view the complete course outline, units, and exercises.
   - Easily track completed lessons (`✓`) and jump directly to any exercise.

3. **Searchable Language Cheatsheet & Universal Glossary**:
   - Click `📖 Cheatsheet` to open the instant-filter reference manual.
   - Covers core computer science definitions: **Borrow Checker**, **ACID**, **AST**, **Closures**, **CSP**, **Covariance / Contravariance**, **Generics**, **RAII**, and **Structural Typing**.

4. **100% Client-Side & Zero Setup**:
   - Runs instantly in any modern web browser via `index.html`.
   - Zero servers or backend dependencies required — works directly on GitHub Pages!

---

## 🚀 Quick Start

Simply open `index.html` in your web browser:
```bash
# On Windows PowerShell:
Start-Process index.html

# Or run local development server:
npx serve .
```

### TypeScript Validation
```bash
npm install
npm run typecheck
```
5. **Printable Certificate of Mastery**: Complete an exam to generate a verified, printable certificate with your name, score, and rank badge.
6. **Gamified XP & Rank System**: Earn XP, level up from *Code Novice* to *Grand Polyglot Architect*, with retro 8-bit audio chimes and canvas confetti celebrations.

---

## 🚀 How to Run

### Option 1: Open Directly in Any Browser (Zero Setup)
Simply open `index.html` in your web browser:
```text
C:\Users\ByronDelRosario\Downloads\New folder\index.html
```

### Option 2: Live on GitHub Pages
1. Go to your repository **Settings** &rarr; **Pages**.
2. Under **Build and deployment**, set branch to **`main`** and folder to **`/ (root)`**.
3. Click **Save**. Your live website will be accessible globally at:  
   `https://byronsanity.github.io/typescript-masterclass/`
