# 🏛️ Polyglot Institute of Technology — University CS Degree Hub

> **Rigorous, collegiate-level computer science curriculum covering formal type lattices, virtual memory topography, storage engine internals, distributed concurrency schedulers, and JIT compilers.**

---

## 🎓 Academic Specializations & Course Catalog

1. 📘 **CS 242: Programming Languages, Type Theory & Compiler Design (TypeScript)**
   - Mathematical Subtyping Lattices ($\top = \text{unknown}$, $\bot = \text{never}$)
   - Category-theoretic variance: Covariance, Contravariance under `--strictFunctionTypes`, Invariance
   - Turing-complete type-level computation: Recursive conditional types, distributive laws over unions, pattern matching via `infer`
   - Zero-cost nominal type modeling via compile-time phantom branding

2. 🗄️ **CS 145: Database Systems Architecture, Storage Engines & Relational Calculus (SQL)**
   - Formal Relational Algebra ($\sigma, \pi, \bowtie_\theta, \gamma$) and B+ Tree indexing fanout
   - Advanced analytical window frames: `DENSE_RANK() OVER (PARTITION BY ... ORDER BY ...)`
   - Transitive closure and hierarchical DAG traversal using recursive CTEs with fixed-point termination
   - Transaction processing, ACID formal guarantees, WAL (Write-Ahead Logging), 2PL, and Multi-Version Concurrency Control (MVCC)

3. 🦀 **CS 213: Systems Programming, Memory Topography & Borrow Mechanics (Rust)**
   - Virtual memory space anatomy: Stack frame layout, heap arena allocators, and memory fences
   - The fundamental theorem of Rust safety: $\text{Aliasing} \oplus \text{Mutability}$
   - Compile-time static analysis: Non-Lexical Lifetimes (NLL), borrow regions, and lifetime variance
   - Zero-cost static monomorphization vs. dynamic vtable dispatch (`&dyn Trait` fat pointers)

4. 🦫 **CS 110: Concurrency, Runtime Schedulers & Distributed Systems (Go)**
   - The Go runtime $M:P:G$ work-stealing scheduler model and non-cooperative preemption
   - Communicating Sequential Processes (CSP) calculi and channel memory internals (`hchan` ring buffer, wait queues)
   - High-throughput worker pool architectures with bounded resource consumption and backpressure
   - Compiler escape analysis: Stack allocation vs. heap allocation decisions

5. 🐍 **CS 107: Interpreter Internals, Virtual Machines & Dynamic Runtimes (Python)**
   - CPython evaluation loop (`ceval.c`), bytecode disassembly (`dis`), and `PyObject` reference counting
   - Python memory layout: PyMalloc arenas, pools, blocks, and cyclic generational garbage collection
   - The Descriptor Protocol (`__get__`, `__set__`, `__delete__`) and C3 Linearization Method Resolution Order (MRO)

6. 🟨 **CS 142: JIT Compilation, Hidden Classes & Web Runtime Architecture (JavaScript)**
   - Google V8 engine pipeline: Ignition Bytecode Interpreter vs. TurboFan Optimizing Compiler
   - Hidden classes (Shapes) and transition trees; avoiding deoptimizations and polymorphic inline caches (IC)
   - Event Loop turn order: Microtask queues (`queueMicrotask`, `Promise`) vs. Macrotask queues

---

## 🖥️ The Academic 3-Pane Laboratory IDE

```
┌─────────────────────────────────┬──────────────────────────────────┬─────────────────────────────┐
│ 1. LECTURE & LAB PRACTICUM      │ 2. LABORATORY SOURCE EDITOR      │ 3. RUNTIME KERNEL & TESTS   │
│                                 │                                  │                             │
│ • Formal Theorems & Semantics   │ • collegiate source tab          │ • Unix/macOS header dots    │
│ • ASCII Memory Layout Diagrams  │ • Synchronized line gutter       │ • Shell prompt ($ ts-node)  │
│ • Rigorous Laboratory Problems: │ • 2-space Tab key handling       │ • Real-time stdout capture  │
│   [✓] 1. Implement ...          │ • [▶ Execute & Verify]           │ • Automated verification    │
│   [✓] 2. Prove exhaustiveness   │ • [↺ Reset Lab] / [📋 Copy]      │ • Diagnostic feedback       │
│ • Professor's Reference Notes   │                                  │ • Dean's Honors Confetti    │
│ • Academic Breadcrumbs (CS 242) │                                  │                             │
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
