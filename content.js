/**
 * Polyglot Code Academy - Multi-Language Master Database
 * Comprehensive curriculum from Terms & Concepts to Syntax to Real-World Applications
 */

const POLYGLOT_LANGUAGES = {
  typescript: {
    id: "typescript",
    name: "TypeScript",
    icon: "📘",
    color: "#3178c6",
    tagline: "Statically typed JavaScript at any scale",
    paradigm: "Structural Typing, OOP, Functional",
    primaryUse: "Modern Web, Full-Stack Node.js, Enterprise Frontends",
    overview: "TypeScript extends JavaScript by adding static type definitions, ensuring compile-time safety, refactoring confidence, and unmatched developer ergonomics.",
    modules: [
      {
        id: "ts-m1",
        title: "Terms & Mental Models",
        badge: "Concepts",
        lessons: [
          {
            id: "ts-terms",
            title: "TypeScript Core Terms & Memory Architecture",
            xp: 50,
            body: `
              <h2>Core Foundational Terms</h2>
              <ul>
                <li><strong>Superset</strong>: Every valid JS program is syntactically valid TS. TS compiles down to clean, standard JS.</li>
                <li><strong>Structural Typing (Duck Typing)</strong>: Compatibility is based on the shape and members of a type, not its explicit declared name.</li>
                <li><strong>Type Lattice (Top & Bottom Types)</strong>: <code>unknown</code> is the type-safe top type (requires narrowing); <code>never</code> is the bottom type (represents impossible states and exhaustive checks).</li>
                <li><strong>Type Erasure</strong>: Types, interfaces, and type aliases exist strictly at compile time. Zero runtime overhead.</li>
              </ul>
            `
          }
        ],
        quiz: [
          {
            q: "What does the TypeScript compiler emit for an interface?",
            opts: ["An ES6 Class", "A frozen object", "Nothing (it is erased)", "A runtime proxy"],
            ans: 2,
            exp: "All TS interfaces and type aliases are erased during the compilation phase."
          }
        ]
      },
      {
        id: "ts-m2",
        title: "Syntax & Type Mechanics",
        badge: "Syntax",
        lessons: [
          {
            id: "ts-syntax",
            title: "Syntax: Unions, Narrowing & Generics",
            xp: 60,
            body: `
              <h2>Key Syntax Patterns</h2>
              <div class="code-container">
                <div class="code-header"><span>syntax.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>// 1. Discriminated Union
type Result&lt;T&gt; = 
  | { success: true; data: T }
  | { success: false; error: string };

// 2. Generic Constraint
function getField&lt;T, K extends keyof T&gt;(obj: T, key: K): T[K] {
  return obj[key];
}

// 3. Satisfies operator (validates without widening)
const theme = {
  primary: "#38bdf8",
  spacing: [0, 4, 8, 16]
} satisfies Record&lt;string, unknown&gt;;</code></pre>
              </div>
            `
          }
        ],
        quiz: [
          {
            q: "What does the satisfies operator do?",
            opts: ["Validates conformance without widening inferred literal types", "Converts to JSON", "Freezes object", "Mocks APIs"],
            ans: 0,
            exp: "satisfies verifies that the expression matches a type while retaining exact inferred literal types."
          }
        ]
      },
      {
        id: "ts-m3",
        title: "Real-World Applications",
        badge: "Applications",
        lessons: [
          {
            id: "ts-app",
            title: "Production Architecture & Full-Stack Systems",
            xp: 75,
            body: `
              <h2>Industry Applications</h2>
              <p>TypeScript is the backbone of modern web ecosystems, including Next.js, NestJS, React, Angular, and Node.js microservices.</p>
              <h3>Branded Types in Domain-Driven Design (DDD)</h3>
              <p>Prevent primitive obsession by branding IDs and monetary currencies so they cannot be accidentally swapped.</p>
            `
          }
        ],
        quiz: [
          {
            q: "Why are Branded Types used in production?",
            opts: ["To enforce nominal typing on identical primitives", "To speed up V8", "To encrypt strings", "To build HTML"],
            ans: 0,
            exp: "Branded types attach unique compile-time tags to prevent mixing up structurally identical primitives like UserId and OrderId."
          }
        ]
      }
    ],
    sandboxStarter: `// TypeScript Interactive Sandbox
type UserRole = "admin" | "editor" | "viewer";

interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
}

function printAccess(user: UserProfile) {
  if (user.role === "admin") {
    console.log("Full Admin Access granted to " + user.name);
  } else {
    console.log("Read-only access for " + user.name);
  }
}

printAccess({ id: "usr_1", name: "Alice", role: "admin" });`
  },

  python: {
    id: "python",
    name: "Python",
    icon: "🐍",
    color: "#3776ab",
    tagline: "Clear, expressive, and powering modern AI & Data",
    paradigm: "Dynamic, OOP, Functional",
    primaryUse: "Artificial Intelligence, Machine Learning, Web APIs, Data Science, Scripting",
    overview: "Python prioritizes human readability and developer velocity. It is the undisputed lingua franca of Artificial Intelligence, Deep Learning (PyTorch, TensorFlow), and data automation.",
    modules: [
      {
        id: "py-m1",
        title: "Terms & Mental Models",
        badge: "Concepts",
        lessons: [
          {
            id: "py-terms",
            title: "Python Terms, GIL & Memory Architecture",
            xp: 50,
            body: `
              <h2>Core Foundational Terms</h2>
              <ul>
                <li><strong>GIL (Global Interpreter Lock)</strong>: A mutex in CPython that prevents multiple native threads from executing Python bytecodes at once. (Use multiprocessing or asyncio for high concurrency).</li>
                <li><strong>Duck Typing</strong>: <em>"If it walks like a duck and quacks like a duck, it's a duck."</em> Python checks methods at invocation time rather than upfront.</li>
                <li><strong>Dunder (Magic) Methods</strong>: Special double-underscore methods (e.g. <code>__init__</code>, <code>__str__</code>, <code>__len__</code>, <code>__getitem__</code>) that hook into Python's native operators.</li>
                <li><strong>Garbage Collection</strong>: CPython uses Reference Counting as its primary memory cleanup mechanism, backed by a generational cyclic GC for circular references.</li>
              </ul>
            `
          }
        ],
        quiz: [
          {
            q: "What is the primary memory management mechanism in CPython?",
            opts: ["Reference Counting + Generational Cyclic GC", "Manual free()", "Mark and Sweep only", "Zero-alloc arena"],
            ans: 0,
            exp: "CPython immediately deallocates an object when its reference count drops to zero, and uses generational GC to resolve circular references."
          }
        ]
      },
      {
        id: "py-m2",
        title: "Syntax & Pythonic Idioms",
        badge: "Syntax",
        lessons: [
          {
            id: "py-syntax",
            title: "Syntax: Comprehensions, Decorators & Type Hinting",
            xp: 60,
            body: `
              <h2>Pythonic Syntax Patterns</h2>
              <div class="code-container">
                <div class="code-header"><span>idioms.py</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code># 1. List & Dict Comprehensions
squares = [x**2 for x in range(10) if x % 2 == 0]
lookup = {f"user_{i}": i * 10 for i in range(5)}

# 2. Decorators (Higher-Order Functions)
import time
from functools import wraps

def timeit(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        print(f"{func.__name__} took {time.perf_counter() - start:.4f}s")
        return result
    return wrapper

# 3. Type Hinting with Dataclasses
from dataclasses import dataclass
from typing import Optional

@dataclass(frozen=True)
class ModelConfig:
    learning_rate: float = 0.001
    batch_size: int = 64
    optimizer: str = "AdamW"
    checkpoint: Optional[str] = None</code></pre>
              </div>
            `
          }
        ],
        quiz: [
          {
            q: "What does the @dataclass decorator automatically generate for a class?",
            opts: ["__init__, __repr__, and __eq__ methods", "A REST API", "SQL tables", "C bindings"],
            ans: 0,
            exp: "@dataclass inspects type annotations and auto-generates boilerplates like __init__, __repr__, and __eq__."
          }
        ]
      },
      {
        id: "py-m3",
        title: "Real-World Applications",
        badge: "Applications",
        lessons: [
          {
            id: "py-app",
            title: "AI Pipelines, FastAPI & Asynchronous Architecture",
            xp: 75,
            body: `
              <h2>High-Performance Async with FastAPI</h2>
              <p>Modern Python microservices leverage <code>asyncio</code> and Pydantic validation via FastAPI for asynchronous I/O:</p>
              <div class="code-container">
                <div class="code-header"><span>api.py</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI()

class InferenceRequest(BaseModel):
    prompt: str = Field(..., min_length=1, max_length=500)
    max_tokens: int = 128

@app.post("/v1/generate")
async def generate_response(req: InferenceRequest):
    return {"generated_text": f"Echo: {req.prompt}", "tokens": req.max_tokens}</code></pre>
              </div>
            `
          }
        ],
        quiz: [
          {
            q: "Why is asyncio beneficial for Python web servers?",
            opts: [
              "It handles thousands of concurrent I/O-bound connections on a single thread using an event loop",
              "It deletes the GIL completely",
              "It converts Python to C++",
              "It runs code on the GPU"
            ],
            ans: 0,
            exp: "asyncio uses an event loop to cooperatively switch between I/O-bound tasks without heavy thread context-switch overhead."
          }
        ]
      }
    ],
    sandboxStarter: `# Python Playground Simulator
# Test Comprehensions and Functional Transformations

numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
evens_squared = [x**2 for x in numbers if x % 2 == 0]

print("Original:", numbers)
print("Evens Squared:", evens_squared)

user_scores = {"Alice": 95, "Bob": 78, "Charlie": 92}
honor_roll = {k: v for k, v in user_scores.items() if v >= 90}
print("Honor Roll:", honor_roll)`
  },

  rust: {
    id: "rust",
    name: "Rust",
    icon: "🦀",
    color: "#dea584",
    tagline: "Fearless concurrency, zero-cost abstractions, memory safety",
    paradigm: "Compiled Systems, Multi-paradigm",
    primaryUse: "Systems Software, WebAssembly, Cloud Infrastructure, Game Engines",
    overview: "Rust delivers C/C++ performance with guaranteed memory safety and data-race prevention without requiring a Garbage Collector, powered by its revolutionary Ownership and Borrowing system.",
    modules: [
      {
        id: "rs-m1",
        title: "Terms & Mental Models",
        badge: "Concepts",
        lessons: [
          {
            id: "rs-terms",
            title: "Ownership, Borrowing & Lifetimes",
            xp: 50,
            body: `
              <h2>The Triad of Rust Safety</h2>
              <ul>
                <li><strong>Ownership Rules</strong>: Each value has an owner; only one owner at a time; dropped when owner leaves scope.</li>
                <li><strong>Borrowing</strong>: You may have either <em>multiple immutable references (&amp;T)</em> OR <em>one mutable reference (&amp;mut T)</em>, but NEVER both!</li>
                <li><strong>Lifetimes ('a)</strong>: Compile-time validation that references never outlive the data they point to.</li>
                <li><strong>Zero-Cost Abstractions</strong>: High-level constructs compile down to machine code equivalent to hand-optimized assembly.</li>
              </ul>
            `
          }
        ],
        quiz: [
          {
            q: "What is the core rule of Rust's borrow checker?",
            opts: [
              "You can have any number of immutable references OR exactly one mutable reference, but not both",
              "Unlimited mutable references allowed",
              "Garbage collector triggers every 10ms",
              "Pointers never drop"
            ],
            ans: 0,
            exp: "The Aliasing XOR Mutability principle guarantees compile-time memory safety and thread safety without a garbage collector."
          }
        ]
      },
      {
        id: "rs-m2",
        title: "Syntax & Core Idioms",
        badge: "Syntax",
        lessons: [
          {
            id: "rs-syntax",
            title: "Enums, Pattern Matching & Error Handling",
            xp: 60,
            body: `
              <h2>Idiomatic Rust Syntax</h2>
              <div class="code-container">
                <div class="code-header"><span>main.rs</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>// 1. Algebraic Data Types
enum NetworkEvent {
    Connect { ip: String, port: u16 },
    Data(Vec&lt;u8&gt;),
    Disconnect,
}

// 2. Pattern Matching with match
fn handle_event(event: NetworkEvent) {
    match event {
        NetworkEvent::Connect { ip, port } => println!("Connected to {}:{}", ip, port),
        NetworkEvent::Data(bytes) => println!("Received {} bytes", bytes.len()),
        NetworkEvent::Disconnect => println!("Disconnected safely"),
    }
}

// 3. Robust Error Handling (Result & the ? operator)
fn read_port_from_env() -> Result&lt;u16, std::num::ParseIntError&gt; {
    let port_str = std::env::var("PORT").unwrap_or_else(|_| "8080".to_string());
    let port = port_str.parse::&lt;u16&gt;()?;
    Ok(port)
}</code></pre>
              </div>
            `
          }
        ],
        quiz: [
          {
            q: "What does the '?' operator do in Rust functions returning Result?",
            opts: [
              "Unwraps Ok(value), or returns early with Err(e)",
              "Generates a random boolean",
              "Creates a null pointer",
              "Ignores compilation errors"
            ],
            ans: 0,
            exp: "The '?' operator is syntactic sugar for early returning if the Result is an Err, or unpacking the inner value if Ok."
          }
        ]
      },
      {
        id: "rs-m3",
        title: "Real-World Applications",
        badge: "Applications",
        lessons: [
          {
            id: "rs-app",
            title: "Tokio Async Runtime & High-Throughput Services",
            xp: 75,
            body: `
              <h2>The Tokio Ecosystem & Systems Architecture</h2>
              <p>Rust powers high-throughput cloud proxies (Cloudflare, Discord), container runtimes (Firecracker microVMs), and WebAssembly applications.</p>
            `
          }
        ],
        quiz: [
          {
            q: "What runtime is the standard for asynchronous networking in Rust?",
            opts: ["Tokio", "V8", "NodeJS", "JVM"],
            ans: 0,
            exp: "Tokio is the industry-standard event-driven asynchronous platform for building high-scale network applications in Rust."
          }
        ]
      }
    ],
    sandboxStarter: `// Rust Mental Sandbox
fn main() {
    let numbers = vec![1, 2, 3, 4, 5];
    
    let sum_of_evens: i32 = numbers
        .iter()
        .filter(|&&x| x % 2 == 0)
        .map(|&x| x * x)
        .sum();

    println!("Sum of even squares: {}", sum_of_evens);
}`
  },

  golang: {
    id: "golang",
    name: "Go (Golang)",
    icon: "🐹",
    color: "#00add8",
    tagline: "Simple, fast, concurrent, and cloud-native",
    paradigm: "Compiled, Concurrent (CSP), Imperative",
    primaryUse: "Cloud Infrastructure, Kubernetes, Docker, Microservices, Network Tools",
    overview: "Designed by Google, Go intentionally rejects cognitive overhead. It compiles directly into a standalone machine binary with built-in CSP concurrency (Goroutines and Channels).",
    modules: [
      {
        id: "go-m1",
        title: "Terms & Mental Models",
        badge: "Concepts",
        lessons: [
          {
            id: "go-terms",
            title: "Go Terms: CSP Concurrency, Slices & Interfaces",
            xp: 50,
            body: `
              <h2>Core Go Concepts</h2>
              <ul>
                <li><strong>Goroutines</strong>: Ultra-lightweight user-space threads multiplexed onto OS threads. Initial stack size is only 2KB.</li>
                <li><strong>Channels (CSP)</strong>: <em>"Do not communicate by sharing memory; instead, share memory by communicating."</em></li>
                <li><strong>Implicit Interfaces</strong>: If a struct implements the methods of an interface, it satisfies it automatically!</li>
                <li><strong>Explicit Error Handling</strong>: Functions return <code>(result, error)</code> pairs handled via <code>if err != nil</code>.</li>
              </ul>
            `
          }
        ],
        quiz: [
          {
            q: "How does a struct implement an interface in Go?",
            opts: ["Implicitly, by having matching methods", "With 'implements' keyword", "Via inheritance", "Using decorators"],
            ans: 0,
            exp: "In Go, interfaces are satisfied implicitly without any declaration of intent."
          }
        ]
      },
      {
        id: "go-m2",
        title: "Syntax & Concurrency",
        badge: "Syntax",
        lessons: [
          {
            id: "go-syntax",
            title: "Goroutines, Channels & Select",
            xp: 60,
            body: `
              <h2>Goroutines and Select Syntax</h2>
              <div class="code-container">
                <div class="code-header"><span>main.go</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>package main

import (
	"fmt"
	"time"
)

func worker(id int, jobs &lt;-chan int, results chan&lt;- int) {
	for j := range jobs {
		time.Sleep(10 * time.Millisecond)
		results &lt;- j * 2
	}
}

func main() {
	jobs := make(chan int, 5)
	results := make(chan int, 5)

	for w := 1; w &lt;= 3; w++ {
		go worker(w, jobs, results)
	}

	for j := 1; j &lt;= 5; j++ {
		jobs &lt;- j
	}
	close(jobs)

	for a := 1; a &lt;= 5; a++ {
		fmt.Println("Result:", &lt;-results)
	}
}</code></pre>
              </div>
            `
          }
        ],
        quiz: [
          {
            q: "What statement is used to multiplex channel communication in Go?",
            opts: ["select", "switch-channel", "listen", "poll"],
            ans: 0,
            exp: "The 'select' statement lets a goroutine wait on multiple communication operations simultaneously."
          }
        ]
      },
      {
        id: "go-m3",
        title: "Real-World Applications",
        badge: "Applications",
        lessons: [
          {
            id: "go-app",
            title: "Microservices & Cloud-Native Platforms",
            xp: 75,
            body: `
              <h2>The Backbone of Cloud Computing</h2>
              <p>Docker, Kubernetes, Terraform, and Prometheus are all written in Go due to its simplicity and small static footprint.</p>
            `
          }
        ],
        quiz: [
          {
            q: "Why is Go chosen for cloud platforms like Kubernetes and Docker?",
            opts: [
              "Fast compile times, native static binary deployment, and efficient concurrency",
              "It runs in the browser",
              "Dynamic scripting syntax",
              "GUI widgets"
            ],
            ans: 0,
            exp: "Go compiles to a single standalone binary with no runtime dependencies, ideal for containerization."
          }
        ]
      }
    ],
    sandboxStarter: `// Go Concurrency Simulation
package main

import "fmt"

func main() {
    ch := make(chan string)

    go func() {
        ch <- "Hello from concurrent Goroutine!"
    }()

    msg := <-ch
    fmt.Println("Received:", msg)
}`
  },

  java: {
    id: "java",
    name: "Java",
    icon: "☕",
    color: "#e76f00",
    tagline: "Write once, run anywhere enterprise architecture",
    paradigm: "Class-based Object-Oriented, JVM Platform",
    primaryUse: "Enterprise Backend (Spring Boot), Android, Big Data (Spark, Kafka)",
    overview: "Java powers mission-critical enterprise systems and financial infrastructure globally. Its robust JVM provides industrial garbage collection, multi-threading, and backward compatibility.",
    modules: [
      {
        id: "java-m1",
        title: "Terms & JVM Architecture",
        badge: "Concepts",
        lessons: [
          {
            id: "java-terms",
            title: "JVM, JIT Compilation & Garbage Collectors",
            xp: 50,
            body: `
              <h2>Core Java Terms</h2>
              <ul>
                <li><strong>JVM & Bytecode</strong>: Java compiles source code into platform-independent bytecode (<code>.class</code>), which is executed by the Java Virtual Machine.</li>
                <li><strong>JIT (Just-In-Time) Compiler</strong>: Hotspot dynamically compiles frequently executed bytecode loops into native machine instructions at runtime.</li>
                <li><strong>Garbage Collection</strong>: Generational collectors (G1GC, ZGC) organize the heap into Young (Eden, Survivor) and Old generations for sub-millisecond pauses.</li>
                <li><strong>Virtual Threads (Project Loom / Java 21+)</strong>: Lightweight user-mode threads providing massive concurrency similar to Go goroutines.</li>
              </ul>
            `
          }
        ],
        quiz: [
          {
            q: "What compiler optimizes HotSpot bytecode into native machine code at runtime?",
            opts: ["JIT Compiler", "javac", "LLVM", "GraalVM AOT only"],
            ans: 0,
            exp: "The Just-In-Time (JIT) compiler identifies hot code paths and converts them directly to host machine instructions."
          }
        ]
      },
      {
        id: "java-m2",
        title: "Syntax: OOP, Streams & Records",
        badge: "Syntax",
        lessons: [
          {
            id: "java-syntax",
            title: "Modern Java: Streams API & Records",
            xp: 60,
            body: `
              <h2>Modern Java Syntax</h2>
              <div class="code-container">
                <div class="code-header"><span>Enterprise.java</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>import java.util.List;
import java.util.stream.Collectors;

// 1. Immutable Data Records (Java 16+)
public record UserRecord(String id, String name, int score) {}

public class StreamDemo {
    public static void main(String[] args) {
        List&lt;UserRecord&gt; users = List.of(
            new UserRecord("1", "Alice", 95),
            new UserRecord("2", "Bob", 72),
            new UserRecord("3", "Charlie", 88)
        );

        // 2. Functional Streams API
        List&lt;String&gt; topStudents = users.stream()
            .filter(u -&gt; u.score() &gt;= 85)
            .map(UserRecord::name)
            .sorted()
            .collect(Collectors.toList());

        System.out.println("Top Performers: " + topStudents);
    }
}</code></pre>
              </div>
            `
          }
        ],
        quiz: [
          {
            q: "What is an immutable record in modern Java?",
            opts: ["A concise class designed to hold immutable data with auto-generated getters and equals/hashCode", "A database table", "A static method", "A thread pool"],
            ans: 0,
            exp: "Records provide transparent, immutable carriers for shallow data, removing verbose getter/setter boilerplate."
          }
        ]
      },
      {
        id: "java-m3",
        title: "Real-World Applications",
        badge: "Applications",
        lessons: [
          {
            id: "java-app",
            title: "Spring Boot Microservices & Enterprise Architecture",
            xp: 75,
            body: `
              <h2>Spring Boot & Distributed Transactions</h2>
              <p>Spring Boot is the gold standard for enterprise REST APIs, dependency injection, and integration with Kafka and relational databases.</p>
            `
          }
        ],
        quiz: [
          {
            q: "Which framework dominates enterprise Java backend development?",
            opts: ["Spring Boot", "Express", "Flask", "Django"],
            ans: 0,
            exp: "Spring Boot is the ubiquitous enterprise framework providing dependency injection, JPA, and cloud security."
          }
        ]
      }
    ],
    sandboxStarter: `// Java Mental Sandbox
public class Main {
    public static void main(String[] args) {
        System.out.println("Initializing JVM Simulator...");
        
        // Simulating functional stream pipeline
        var names = java.util.List.of("Alice", "Bob", "Charlie", "David");
        var filtered = names.stream()
            .filter(n -> n.startsWith("A") || n.startsWith("C"))
            .toList();

        System.out.println("Filtered: " + filtered);
    }
}`
  },

  cpp: {
    id: "cpp",
    name: "C++",
    icon: "⚡",
    color: "#00599c",
    tagline: "Raw performance, direct hardware control, systems mastery",
    paradigm: "Compiled Systems, Multi-paradigm (OOP, Generic, Procedural)",
    primaryUse: "AAA Game Engines (Unreal), High-Frequency Trading, Operating Systems, Browsers",
    overview: "C++ gives developers absolute control over memory, cache locality, and hardware execution with zero mandatory runtime overhead, driving game physics, graphics, and performance-critical systems.",
    modules: [
      {
        id: "cpp-m1",
        title: "Terms & Memory Models",
        badge: "Concepts",
        lessons: [
          {
            id: "cpp-terms",
            title: "RAII, Pointers, References & The Rule of 5",
            xp: 50,
            body: `
              <h2>Core C++ Concepts</h2>
              <ul>
                <li><strong>RAII (Resource Acquisition Is Initialization)</strong>: Destructors automatically release memory, file descriptors, and mutex locks when objects leave scope.</li>
                <li><strong>Pointers vs. References</strong>: Pointers store a memory address and can be re-assigned or null; references are immutable aliases to an existing object.</li>
                <li><strong>Smart Pointers</strong>: <code>std::unique_ptr</code> (exclusive ownership) and <code>std::shared_ptr</code> (reference-counted ownership).</li>
                <li><strong>The Rule of 5</strong>: If you define a destructor, you likely need copy constructor, copy assignment, move constructor, and move assignment.</li>
              </ul>
            `
          }
        ],
        quiz: [
          {
            q: "What does RAII stand for in C++?",
            opts: [
              "Resource Acquisition Is Initialization",
              "Random Allocation In Interceptors",
              "Read Array Index Iteration",
              "Realtime Async Instruction Invocation"
            ],
            ans: 0,
            exp: "RAII ties resource lifecycle to object lifetime, ensuring deterministic destruction without memory leaks."
          }
        ]
      },
      {
        id: "cpp-m2",
        title: "Syntax: Templates & Modern C++",
        badge: "Syntax",
        lessons: [
          {
            id: "cpp-syntax",
            title: "Modern C++20: Templates & Smart Pointers",
            xp: 60,
            body: `
              <h2>Modern C++ Syntax</h2>
              <div class="code-container">
                <div class="code-header"><span>engine.cpp</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>#include &lt;iostream&gt;
#include &lt;memory&gt;
#include &lt;vector&gt;

// 1. Class with RAII Smart Pointer
class GameObject {
public:
    std::string name;
    GameObject(std::string n) : name(std::move(n)) {
        std::cout &lt;&lt; "Spawned: " &lt;&lt; name &lt;&lt; "\\n";
    }
    ~GameObject() {
        std::cout &lt;&lt; "Destroyed: " &lt;&lt; name &lt;&lt; "\\n";
    }
};

int main() {
    // std::make_unique guarantees no memory leaks
    auto player = std::make_unique&lt;GameObject&gt;("CyberWarrior");
    std::cout &lt;&lt; "Active Entity: " &lt;&lt; player-&gt;name &lt;&lt; "\\n";
    // player is automatically deleted when exiting main()!
    return 0;
}</code></pre>
              </div>
            `
          }
        ],
        quiz: [
          {
            q: "Which smart pointer represents exclusive, single-owner ownership?",
            opts: ["std::unique_ptr", "std::shared_ptr", "std::weak_ptr", "raw void*"],
            ans: 0,
            exp: "std::unique_ptr cannot be copied, only moved, guaranteeing zero-overhead exclusive ownership."
          }
        ]
      },
      {
        id: "cpp-m3",
        title: "Real-World Applications",
        badge: "Applications",
        lessons: [
          {
            id: "cpp-app",
            title: "Game Engines & High-Frequency Trading (HFT)",
            xp: 75,
            body: `
              <h2>Microsecond Latency Optimization</h2>
              <p>Unreal Engine 5 and sub-microsecond algorithmic trading platforms rely on C++ data-oriented design (cache line alignment, branch prediction, and SIMD intrinsics).</p>
            `
          }
        ],
        quiz: [
          {
            q: "Why do game engines and financial exchange systems choose C++?",
            opts: [
              "Deterministic memory management without garbage collection pauses and direct CPU cache access",
              "It is easier to learn than Python",
              "It runs directly inside web browsers without compilation",
              "Dynamic typing"
            ],
            ans: 0,
            exp: "Eliminating garbage collection pauses guarantees deterministic real-time frame rates and latency SLAs."
          }
        ]
      }
    ],
    sandboxStarter: `// C++ Hardware Simulator
#include <iostream>
#include <vector>

int main() {
    std::vector<int> numbers = {10, 20, 30, 40, 50};
    int total = 0;

    for (const auto& n : numbers) {
        total += n;
    }

    std::cout << "Computed Total: " << total << std::endl;
    return 0;
}`
  },

  sql: {
    id: "sql",
    name: "SQL",
    icon: "🗄️",
    color: "#e38c00",
    tagline: "The universal language of structured relational data",
    paradigm: "Declarative, Set-Based Querying",
    primaryUse: "Databases, Data Warehousing, Analytics, Backend Persistence",
    overview: "SQL is the declarative standard for defining, querying, and mutating relational databases like PostgreSQL, MySQL, SQLite, and Snowflake.",
    modules: [
      {
        id: "sql-m1",
        title: "Terms & Relational Models",
        badge: "Concepts",
        lessons: [
          {
            id: "sql-terms",
            title: "ACID, Relational Algebra & Normalization",
            xp: 50,
            body: `
              <h2>The Pillars of Relational Data</h2>
              <ul>
                <li><strong>ACID Transactions</strong>: Atomicity (all or nothing), Consistency (valid states), Isolation (concurrent safety), Durability (persisted on disk).</li>
                <li><strong>B-Tree Indexes</strong>: Balanced tree structures providing O(log N) lookup time.</li>
                <li><strong>Normalization</strong>: Organizing schema to reduce data redundancy (1NF, 2NF, 3NF).</li>
              </ul>
            `
          }
        ],
        quiz: [
          {
            q: "What does the 'A' in ACID stand for?",
            opts: ["Atomicity", "Availability", "Authentication", "Array"],
            ans: 0,
            exp: "Atomicity ensures all-or-nothing transactional guarantees."
          }
        ]
      },
      {
        id: "sql-m2",
        title: "Syntax & Analytical Queries",
        badge: "Syntax",
        lessons: [
          {
            id: "sql-syntax",
            title: "JOINs, Window Functions & CTEs",
            xp: 60,
            body: `
              <h2>Advanced Analytical SQL Syntax</h2>
              <div class="code-container">
                <div class="code-header"><span>query.sql</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>-- Common Table Expression (CTE) with Window Function
WITH RankedSales AS (
  SELECT 
    employee_id,
    department,
    amount,
    ROW_NUMBER() OVER(
      PARTITION BY department 
      ORDER BY amount DESC
    ) as rank_in_dept
  FROM sales
)
SELECT * FROM RankedSales 
WHERE rank_in_dept <= 3;</code></pre>
              </div>
            `
          }
        ],
        quiz: [
          {
            q: "What is the key difference between WHERE and HAVING?",
            opts: [
              "WHERE filters individual rows; HAVING filters aggregated groups",
              "WHERE is only for numbers",
              "HAVING is faster than WHERE",
              "They are interchangeable"
            ],
            ans: 0,
            exp: "WHERE filters rows before GROUP BY aggregation; HAVING filters post-aggregated groups."
          }
        ]
      },
      {
        id: "sql-m3",
        title: "Real-World Applications",
        badge: "Applications",
        lessons: [
          {
            id: "sql-app",
            title: "Performance Optimization & Index Design",
            xp: 75,
            body: `
              <h2>Analyzing Query Execution Plans</h2>
              <p>Use <code>EXPLAIN ANALYZE</code> to detect sequential scans, bad join algorithms (nested loop vs hash join), and missing composite indexes.</p>
            `
          }
        ],
        quiz: [
          {
            q: "What command inspects internal execution steps for a query?",
            opts: ["EXPLAIN ANALYZE", "SHOW RUNTIME", "DEBUG QUERY", "INSPECT INDEX"],
            ans: 0,
            exp: "EXPLAIN ANALYZE executes the query and prints detailed tree steps with row estimates and actual timings."
          }
        ]
      }
    ],
    sandboxStarter: `-- SQL Query Sandbox
SELECT 
  dept.department_name,
  COUNT(emp.id) as total_employees,
  AVG(emp.salary) as average_salary
FROM departments dept
LEFT JOIN employees emp ON dept.id = emp.department_id
GROUP BY dept.department_name
HAVING COUNT(emp.id) > 5
ORDER BY average_salary DESC;`
  }
};
