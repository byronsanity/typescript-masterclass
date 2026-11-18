/* Add optional shared zero-start lessons after every selected language's own course path. */
(() => {
  const lessons = [
    {
      id: "programs-are-instructions", title: "What is a computer program?",
      outcome: "A program is a set of ordered instructions that transforms input into output.",
      explanation: "A computer follows instructions literally. A program describes a task as small steps, receives information, changes values, and produces a result. You can plan these steps before choosing a programming language.",
      example: "Input: two numbers\nSteps: add the numbers\nOutput: their sum",
      practice: "Describe the steps a program would use to decide whether a learner passed.",
      question: "What does a program do with instructions and input?",
      answer: "It follows the instructions to transform input into a result.",
      choices: ["It guesses what the programmer meant.", "It follows the instructions to transform input into a result.", "It changes its own rules whenever input changes.", "It can only display text and cannot calculate."]
    },
    {
      id: "plan-before-code", title: "Turn a goal into small steps",
      outcome: "Break a goal into inputs, rules, expected output, and a sequence of actions.",
      explanation: "Before typing, restate the goal, list the information available, write the rules, and decide what result should appear. A tiny worked example exposes missing decisions before syntax distracts you.",
      example: "Goal: total passing scores\nInput: a list of scores and a passing threshold\nRule: add scores greater than or equal to the threshold\nOutput: one total",
      practice: "Plan a program that counts words longer than five characters. What should it do with an empty list?",
      question: "Why identify inputs, rules, and outputs before coding?",
      answer: "The plan makes expected behavior testable and reveals missing cases early.",
      choices: ["The plan makes expected behavior testable and reveals missing cases early.", "Planning guarantees the first implementation has no bugs.", "Inputs can be ignored until the program is finished.", "A longer plan makes the computer execute code faster."]
    },
    {
      id: "decompose-goal-before-syntax", title: "Break a goal into a traceable algorithm",
      outcome: "Turn a plain-language goal into inputs, outputs, rules, edge cases, a trace table, and pseudocode before choosing syntax.",
      explanation: "First restate the goal. Name each input and output, write the rule in ordinary words, and decide what should happen at boundaries. Draw a small input-to-output trace, including an empty case. Only then write pseudocode that names each step without borrowing a particular language's punctuation.",
      example: "Goal: count scores at or above the cutoff\nInput: scores, cutoff = 60\nOutput: one count\n\nTrace (score | passes? | count)\n59 | no  | 0\n60 | yes | 1\n73 | yes | 2\n\nPseudocode:\ncount <- 0\nFOR EACH score IN scores:\n  IF score >= cutoff:\n    count <- count + 1\nRETURN count\n\nEmpty input: [] -> 0",
      practice: "Before writing code or asking for a generated solution, plan how to count words longer than five characters. Draw cases for an empty list and words of lengths five and six, then write pseudocode.",
      question: "What should a problem plan establish before language syntax is chosen?",
      answer: "It should establish the inputs, output, constraints, rules, boundary cases, and a traceable pseudocode sequence.",
      choices: ["It should establish the inputs, output, constraints, rules, boundary cases, and a traceable pseudocode sequence.", "It should pick a loop keyword before the goal is understood.", "It should use the longest possible example so no edge cases are needed.", "It should ask a tool to choose the expected output."]
    },
    {
      id: "human-compiler-state-trace", title: "Trace variables, calls, and references by hand",
      outcome: "Track changing bindings, function frames, lexical scope lookup, and shared references one step at a time.",
      explanation: "A human compiler records the state after each operation instead of guessing from the final line. A call creates an execution frame for its parameters and locals; name lookup follows the language's scope rules, often from the current lexical scope outward. A heap-and-stack drawing is a useful model, but runtimes may optimize or represent values differently, and not every local is guaranteed to live in a physical stack slot.",
      example: "Pseudocode (not a language file):\nmodule rate = 2\nouter(value):\n  factor = 3\n  inner(): RETURN value + factor + rate\n  RETURN inner()\nprint(outer(4))\n\nExecution trace:\n1. module binds rate = 2\n2. call outer(value = 4); add an outer frame\n3. outer binds factor = 3\n4. call inner(); look up value=4 and factor=3 in outer, rate=2 in module\n5. inner returns 9; pop inner, then outer; module prints 9\n\nReference pseudocode:\nfirst = [7]\nsecond = first\nappend(second, 9)\n\nIllustrative reference model (not a physical layout guarantee):\nmodule names: first -> object A; second -> object A\nheap model: object A = [7, 9]",
      practice: "Trace outer(4) without running it. Write each active frame, where each name is found, and what value returns from inner. Then draw two names pointing to one mutable list.",
      question: "Where does inner find factor when it is not defined in inner itself?",
      answer: "It looks in the enclosing lexical scope, where outer defined factor, before continuing outward.",
      choices: ["In the enclosing lexical scope where outer defined factor.", "It invents a new value because names are not shared between functions.", "It always reads the most recently declared variable anywhere in the program.", "It reads factor from a heap address chosen by the operating system."]
    },
    {
      id: "expressions-and-statements", title: "Evaluate expressions and separate them from statements",
      outcome: "Tell which code produces a value, apply precedence deliberately, and reason about short-circuit evaluation.",
      explanation: "An expression is evaluated to produce a value; a statement performs an action or controls execution, although some languages treat assignment as both. Precedence decides which operators group first, so multiplication usually happens before addition. Parentheses make intended grouping explicit. A short-circuit logical operator may skip its right operand when the left value already decides the result. Operator spelling, precedence, truth rules, and coercion differ by language.",
      example: "3 + 4 * 2       -> 11\n(3 + 4) * 2     -> 14\nfalse AND check() -> false; check() is skipped when AND short-circuits\n\nThe meaning of \"3\" + 4 is language-specific:\nsome languages add after conversion; others concatenate or reject it.",
      practice: "Without running code, group 5 + 2 * 3, then compare it with (5 + 2) * 3. Name one reason parentheses can help even when precedence is known.",
      question: "What does operator precedence determine?",
      answer: "It determines how operators group when an expression has no parentheses.",
      choices: ["It determines how operators group when an expression has no parentheses.", "It determines which variable is stored on the heap.", "It makes every language convert text to numbers the same way.", "It guarantees that both sides of every logical operator run."]
    },
    {
      id: "loop-invariants-and-boundaries", title: "Trace a loop with a counter invariant",
      outcome: "Trace initialization, condition, body, update, a loop invariant, and termination to catch boundary errors.",
      explanation: "Read a counter loop in four places: its initialization, its condition before each pass, the body, and the update. Write what must be true before every pass. Then show why one update moves closer to a stopping condition. Half-open ranges include the start and exclude the end in many languages, but syntax differs.",
      example: "Pseudocode: sum the three values [4, 8, 12]\nvalues = [4, 8, 12]\ni = 0\ntotal = 0\nWHILE i < length(values):\n  total = total + values[i]\n  i = i + 1\n\nBefore pass | i | total | processed prefix sum\n1           | 0 | 0     | 0\n2           | 1 | 4     | 4\n3           | 2 | 12    | 12\nstop        | 3 | 24    | all values\n\nInvariant: total equals the sum of values before index i.\nTermination: i increases by 1 until it equals length(values).",
      practice: "Trace the same loop for an empty list and for one item. Which initial condition prevents an invalid index, and what makes the loop terminate?",
      question: "What does the loop invariant describe in the worked example?",
      answer: "Before each pass, total equals the sum of the values in the already processed prefix.",
      choices: ["Before each pass, total equals the sum of the values in the already processed prefix.", "The loop body always runs at least once.", "The counter can only change inside the condition.", "The array's final item has index equal to its length."]
    },
    {
      id: "syntax-anatomy-and-equality", title: "Name the parts of a function and its punctuation",
      outcome: "Identify a function keyword, name, parameters, types, return type, body delimiters, and operators without confusing assignment with equality.",
      explanation: "Syntax is the language's grammar. In this TypeScript 5.x example, function is the keyword, isPassing is the identifier, score and cutoff are parameters, number is each parameter type, the final boolean is the return type, parentheses group parameters, braces delimit the body, and the semicolon ends the return statement. Replacing >= with = would assign cutoff to score and return a number, which violates the declared boolean return type. The colon in a type annotation is not a universal rule: Python uses a colon after a function header and indentation for its body. In JavaScript and TypeScript, = assigns, == compares after coercion, and === compares without that coercion. Python, Java, and C# use == for equality and do not have ===; SQL commonly uses = for comparison.",
      example: "TypeScript 5.x:\nfunction isPassing(score: number, cutoff: number): boolean {\n  return score >= cutoff;\n}\n\nlet score: number = 58;\nscore = 60;       // assignment in JavaScript / TypeScript\nconst matches: boolean = score === 60;\nconsole.log(matches);  // true",
      practice: "Label each part of isPassing. Then explain why replacing score >= cutoff with score = cutoff changes the operation instead of checking the rule.",
      question: "What does = mean in the assignment line of the TypeScript example?",
      answer: "It assigns a value to the score binding; it does not compare score with 60.",
      choices: ["It assigns a value to the score binding; it does not compare score with 60.", "It tests strict equality in every programming language.", "It declares the return type of the function.", "It opens the function body."]
    },
    {
      id: "mutation-copy-and-immutability", title: "Distinguish mutation, aliases, and copies",
      outcome: "Predict when changes are shared, and distinguish a new outer container from a deep copy.",
      explanation: "Assignment may bind a second name to the same mutable object. A shallow copy creates a new outer container but commonly keeps references to nested objects. A deep copy attempts to copy nested values too, subject to the language and value types. Immutable updates produce a new value instead of changing the old one. A constant binding does not necessarily make the object immutable.",
      example: "Python 3.8+ (walkthrough-only):\nimport copy\noriginal = [{\"tags\": [\"starter\"]}]\nalias = original\nshallow = original.copy()\ndeep = copy.deepcopy(original)\nshallow[0][\"tags\"].append(\"new\")\nprint(original[0][\"tags\"])\nprint(deep[0][\"tags\"])\n\nOutput:\n['starter', 'new']\n['starter']",
      practice: "Draw the outer list and its nested tags list before and after append. Mark which names share each object, then explain why deep still prints only starter.",
      question: "What does this shallow copy leave shared?",
      answer: "It creates a new outer list but keeps the nested dictionary and tags list shared with original.",
      choices: ["It creates a new outer list but keeps the nested dictionary and tags list shared with original.", "It recursively duplicates every object and makes the result immutable.", "It freezes original so append cannot change anything.", "It copies only the variable name and discards the list."]
    },
    {
      id: "collection-memory-representations", title: "Separate collection behavior from memory layout",
      outcome: "Compare indexed sequences and hash maps while checking which storage details are language guarantees.",
      explanation: "An array, list, or slice is an ordered indexed abstraction, but its physical representation depends on the language and runtime. C arrays, Rust arrays and Vec values, and a Go slice's backing array store element slots contiguously. A Go slice itself is a descriptor referring to that backing array. CPython lists commonly store references in a resizable array, while JavaScript does not specify an Array's physical layout. Hash maps use a hash to narrow candidate entries and equality to distinguish collisions; their exact buckets and storage are implementation details. References, stack frames, and heap objects are also useful models, not one universal layout.",
      example: "Common representation examples (not a universal memory diagram):\nC / Rust Vec:       [element][element][element]\nGo slice:           (backing-array reference, length, capacity)\nLinked list:        [value | next] -> [value | next] -> [value | null]\nCPython list:       [object reference][object reference] -> objects\nHash map lookup:    hash(key) -> candidate entries -> equality check\n\nDo not infer physical addresses from the word array, list, or map.",
      practice: "A program needs ordered position access and repeated lookup by user ID. Choose a sequence, a map, or both. State which performance claim is an abstraction and which storage detail depends on a specific runtime.",
      question: "Does calling a collection an array guarantee contiguous element storage in every language?",
      answer: "No. Some languages guarantee or commonly use contiguous slots, but other language specifications leave the physical layout to the runtime.",
      glossaryTerms: [
        { term: "Contiguous storage", def: "Adjacent element slots in a sequence's backing storage, where guaranteed by the language or implementation.", level: "Beginner" },
        { term: "Linked list", def: "A sequence of nodes connected through references rather than direct indexing into one contiguous block.", level: "Beginner" },
        { term: "Hash map", def: "A key-value collection that uses hashing to find candidate entries and equality to resolve them.", level: "Beginner" },
        { term: "Hash collision", def: "The event where distinct keys map to the same hash value or bucket and need equality checks.", level: "Intermediate" }
      ],
      choices: ["No. Some languages guarantee or commonly use contiguous slots, but other language specifications leave the physical layout to the runtime.", "Yes. Every array, list, slice, and map has the same physical layout.", "Yes. All objects and their variables are stored directly on the call stack.", "No. Indexed collections cannot provide access by position."]
    },
    {
      id: "first-editor-and-file", title: "Use an editor, save a file, and run it",
      outcome: "Recognize the source file, save changes, and use the course runner to execute them.",
      explanation: "A code editor stores source text in a file. Save the file before running so the runner sees your latest change. The terminal or course runner starts the program and displays output or errors.",
      example: "Edit source → save file → run command → read output → revise",
      practice: "Name the file, the run button or command, and the place where output appears in this project.",
      question: "Why save a source file before running it?",
      answer: "The runner uses the saved file, so unsaved edits may not be part of the program that runs.",
      choices: ["Saving makes the program correct automatically.", "The runner uses the saved file, so unsaved edits may not be part of the program that runs.", "The computer cannot read text files.", "The terminal permanently changes source code when it runs."]
    },
    {
      id: "read-code-top-to-bottom", title: "Read simple code one step at a time",
      outcome: "Trace statements in order and predict what each instruction changes.",
      explanation: "Most beginner programs execute statements in sequence. Read one line, update your mental values, and only then move to the next. Predicting first helps you learn from the actual output.",
      example: "total = 2\ntotal = total + 3\nprint(total)  →  5",
      practice: "Trace total = 10, then total = total - 4, then print(total).",
      question: "What should you do when tracing a short program?",
      answer: "Follow each statement in order and update the values you are tracking.",
      choices: ["Read only the last line.", "Follow each statement in order and update the values you are tracking.", "Assume every variable keeps its first value.", "Run it repeatedly without reading the code."]
    },
    {
      id: "syntax-and-meaning", title: "Separate syntax errors from logic errors",
      outcome: "Tell when code is invalid text apart from valid code with the wrong behavior.",
      explanation: "Syntax rules describe valid forms in a language. A syntax error means the text cannot be parsed or compiled. A logic error means the program runs but does not produce the intended result.",
      example: "Syntax problem: a missing closing bracket\nLogic problem: adding a fee twice",
      practice: "Classify a misspelled keyword and a program that returns one point too few.",
      question: "How is a logic error different from a syntax error?",
      answer: "A logic error runs with the wrong result, while a syntax error prevents the code from being understood.",
      choices: ["A logic error runs with the wrong result, while a syntax error prevents the code from being understood.", "A logic error is always a computer hardware failure.", "Syntax errors only happen after a program is deployed.", "There is no difference between the two."]
    },
    {
      id: "first-tests-and-boundaries", title: "Check one normal case and one edge case",
      outcome: "Test expected behavior with a typical input and a boundary such as zero or empty input.",
      explanation: "A program that works for one example may still fail at zero, an empty collection, the exact limit, or malformed input. Choose inputs that test the rule, then compare actual and expected results.",
      example: "Rule: score >= 60 passes\nTry: 82 (normal), 60 (boundary), 59 (just below)",
      practice: "Choose three inputs for a function that returns the largest number in a list. Decide what an empty list means.",
      question: "Why test a boundary value such as exactly 60?",
      answer: "It checks whether the comparison includes the limit as the requirement specifies.",
      choices: ["It checks whether the comparison includes the limit as the requirement specifies.", "It makes the program run faster.", "Boundary values are always invalid.", "It replaces the need to test normal inputs."]
    },
    {
      id: "debug-with-evidence", title: "Debug by reading errors and narrowing the cause",
      outcome: "Reproduce a problem, inspect the error, and change one likely cause at a time.",
      explanation: "When something fails, keep the exact error, note the input that caused it, and find the first line that does not match your prediction. Change one thing, run the same case again, and record whether the result changed.",
      example: "Reproduce → read the first useful error line → inspect nearby values → make one change → rerun",
      practice: "A result is 24 but you expected 20. What input and intermediate value would you inspect first?",
      question: "Why change one suspected cause at a time?",
      answer: "It gives evidence about which change affected the behavior.",
      choices: ["It gives evidence about which change affected the behavior.", "It prevents the program from ever having another bug.", "It hides errors from the compiler.", "It means tests are no longer needed."]
    },
    {
      id: "learn-without-copying", title: "Use help and AI as a tutor, not a replacement",
      outcome: "Make an attempt, ask for a focused hint, verify it, and explain the solution yourself.",
      explanation: "A tool can answer questions, explain errors, or offer one hint at a time. Keep ownership of the work: try first, compare suggestions with documentation and tests, and rewrite the solution in your own words.",
      example: "Try → ask for one hint → test the idea → revise → explain the result",
      practice: "Write a question that asks for help finding a bug without asking for a complete solution.",
      question: "How can an AI assistant help you learn while you remain the programmer?",
      answer: "Ask for explanations or focused hints, verify suggestions, and explain the tested solution yourself.",
      choices: ["Accept its first answer without running the code.", "Ask for explanations or focused hints, verify suggestions, and explain the tested solution yourself.", "Hide errors so the tool can finish faster.", "Copy code without understanding its inputs and outputs."]
    },
    {
      id: "memory-lifetimes-and-ownership", level: "Advanced", title: "Follow memory ownership and object lifetimes",
      outcome: "Trace call frames, allocated objects, references, owners, and cleanup without treating stack and heap as universal physical layouts.",
      explanation: "A call frame is the state associated with one active function call. A heap is a common model for dynamically allocated objects whose lifetimes may outlast a call; exact placement is runtime-dependent. A pointer or reference is a way to reach data, with safety and ownership rules determined by the language. A leak occurs when a program can no longer use memory it allocated but has not released, or when an unwanted reference keeps an object reachable. Tracing collectors such as mark-and-sweep start from roots, mark reachable objects, then reclaim unmarked ones. Reference counting reclaims objects when counts reach zero, but cycles need extra handling. C makes allocation and release explicit with malloc/free. Rust checks ownership and borrowing at compile time and normally drops owned values automatically; safe Rust prevents many dangling-reference errors without requiring each value to be manually freed.",
      example: "C17 standalone source (walkthrough-only in this shared lesson; compile with a C17 toolchain):\n#include <stddef.h>\n#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    const size_t count = 4;\n    int *values = malloc(count * sizeof *values); // request storage\n    if (values == NULL) return 1;                 // check failure\n    int total = 0;\n    for (size_t i = 0; i < count; i++) {\n        values[i] = (int)i;                       // initialize before reading\n        total += values[i];\n    }\n    printf(\"%d\\n\", total);                    // prints 6\n    free(values);                                 // release exactly once\n    return 0;                                     // do not use values after free\n}\n\nRust ownership model (pseudocode, not Rust syntax):\nowner owns a String\nborrowed = shared reference to owner\nread borrowed while owner is alive\nowner is dropped after its last use\n\nCall model: caller frame -> callee frame -> returned value; a returned reference must not outlive the value it refers to.",
      practice: "Draw roots, reachable objects, and an unreachable cycle for a tracing collector. Then compare what a C owner must do after malloc with what Rust's ownership rules arrange when an owned value leaves scope.",
      question: "Why can a reference-counted collector keep a cycle alive even when no program root can reach that cycle?",
      answer: "The objects in the cycle keep each other's reference counts above zero, even though the cycle is unreachable from the program's roots.",
      choices: ["The objects in the cycle keep each other's reference counts above zero, even though the cycle is unreachable from the program's roots.", "Reference counting cannot track any references.", "Every object is permanently stored on the call stack.", "A cycle always has a pointer to the operating system."],
      glossaryTerms: [
        { term: "Call frame", def: "The parameters, local state, and return information for one active function call.", level: "Beginner" },
        { term: "Heap", def: "A common model for dynamically allocated objects whose lifetime may outlast one call frame.", level: "Intermediate" },
        { term: "Heap allocation", def: "Storage requested at runtime whose lifetime is managed by the language, runtime, or program.", level: "Intermediate" },
        { term: "Pointer", def: "A value that identifies or refers to a location; valid use and safety rules depend on the language.", level: "Intermediate" },
        { term: "Reference", def: "A way for code to reach another value or object; exact representation and lifetime rules depend on the language.", level: "Intermediate" },
        { term: "Memory leak", def: "Memory that stays allocated or reachable although the program no longer needs it.", level: "Intermediate" },
        { term: "Garbage collection", def: "Automatic memory reclamation managed by a runtime; tracing collectors typically reclaim objects that are no longer reachable from roots.", level: "Advanced" },
        { term: "Mark-and-sweep", def: "A tracing collection strategy that marks reachable objects and reclaims unmarked ones.", level: "Advanced" },
        { term: "Reference counting", def: "A lifetime strategy that tracks references and normally reclaims an object when its count reaches zero.", level: "Advanced" },
        { term: "Ownership", def: "A rule that identifies which value is responsible for an object's lifetime and cleanup.", level: "Advanced" },
        { term: "Borrow", def: "A temporary reference to a value without taking ownership of it.", level: "Advanced" },
        { term: "malloc/free", def: "C library operations used to request and release dynamically allocated storage; the program must handle ownership and cleanup correctly.", level: "Advanced" }
      ]
    },
    {
      id: "async-event-loop-and-races", level: "Advanced", title: "Explain the event loop, async work, and races",
      outcome: "Trace synchronous work and queued callbacks, distinguish waiting from parallel execution, and find interleavings that can lose updates.",
      explanation: "In a JavaScript agent, the current job runs to completion before queued promise reactions run. Browser and Node.js event loops coordinate tasks and asynchronous I/O; await suspends the current async function until its promise settles, but it does not make CPU-heavy code run in parallel. Node.js also uses operating-system facilities and a worker pool for some operations; worker_threads can run JavaScript on separate threads. Browser Workers use separate agents and communicate by messages or explicitly shared memory, and they do not directly manipulate the page DOM. A logical race can happen when multiple async operations read and later write shared state across awaits. True shared-memory races require concurrent agents or threads without coordination. Lock cycles can deadlock; promise dependency cycles can also leave work waiting forever.",
      example: "JavaScript ES2022 (standalone snippet; walkthrough-only in this shared lesson):\nconsole.log(\"A\");\nPromise.resolve().then(() => console.log(\"microtask\"));\nconsole.log(\"B\");\n\nOutput:\nA\nB\nmicrotask\n\nTrace: current job prints A, queues the promise reaction, prints B, then the event loop runs the reaction.",
      practice: "Two async requests both read balance 10, await a response, add 5, then write. Trace an interleaving that stores 15 instead of 20. Name one design that makes the update atomic or serializes it.",
      question: "Does await automatically move CPU-heavy JavaScript work to another thread?",
      answer: "No. It suspends an async function while awaiting a promise; CPU parallelism needs a worker, another process, native code, or another explicit parallel facility.",
      choices: ["No. It suspends an async function while awaiting a promise; CPU parallelism needs a worker, another process, native code, or another explicit parallel facility.", "Yes. Every await creates a new operating-system thread.", "Yes. It prevents all races by locking every variable.", "No. It blocks the event loop until the promise is fulfilled."],
      glossaryTerms: [
        { term: "Event loop", def: "A runtime mechanism that schedules queued work when the current job has finished or can continue.", level: "Intermediate" },
        { term: "Promise reaction", def: "A callback scheduled to run after a promise settles, following the runtime's job-queue rules.", level: "Intermediate" },
        { term: "Race condition", def: "A result that depends on the timing or ordering of operations that interact with shared state.", level: "Advanced" },
        { term: "Deadlock", def: "A state where work cannot proceed because each participant waits on a resource held by another.", level: "Advanced" },
        { term: "Worker thread", def: "A separate thread that can perform work alongside the main thread, with communication and memory rules defined by its runtime.", level: "Advanced" }
      ]
    },
    {
      id: "network-transports-and-api-contracts", level: "Advanced", title: "Trace a network API across transport and data formats",
      outcome: "Explain a basic HTTPS request path, compare TCP with UDP, and design a client around explicit serialization and failure rules.",
      explanation: "A client commonly resolves a service name, opens a transport connection, validates TLS for HTTPS, then exchanges HTTP messages. TCP provides a reliable, ordered byte stream; it does not preserve application message boundaries. UDP sends independent datagrams without TCP's delivery or ordering guarantees. HTTP/3 uses QUIC over UDP, so UDP is not limited to unreliable application protocols. A socket is an operating-system or runtime endpoint used to send and receive network data. JSON is readable text with flexible tooling; Protocol Buffers (Protobuf) use a schema and compact binary encoding, with generated code and compatibility rules. REST-style APIs model resources and use HTTP methods and status codes consistently. Clients still need timeouts, response validation, and careful retries; a timeout does not prove the server did not apply a change.",
      example: "Request path (protocol walkthrough; not executable code):\nservice name -> DNS result -> socket connection -> TLS certificate check -> HTTP request -> status and response body\n\nClient contract:\nGET /v1/orders/42 -> parse response -> validate required fields -> report success or a typed failure\nPOST /v1/orders with an idempotency key -> bounded retry only when the API contract permits it",
      practice: "For a chat message, choose whether a reliable ordered TCP stream or UDP datagrams fit the requirement. Then sketch an HTTP resource path, response data format, timeout, and retry rule for creating an order.",
      question: "Why should an HTTP client validate parsed JSON instead of trusting it because parsing succeeded?",
      answer: "Parsing checks the JSON syntax, not that the fields, types, ranges, and meanings satisfy the application's contract.",
      choices: ["Parsing checks the JSON syntax, not that the fields, types, ranges, and meanings satisfy the application's contract.", "Valid JSON is always a complete and trusted order record.", "A network response cannot contain user-controlled values.", "Schema validation is the same thing as TLS encryption."],
      glossaryTerms: [
        { term: "TCP", def: "A transport protocol that provides a reliable, ordered byte stream between endpoints.", level: "Intermediate" },
        { term: "UDP", def: "A datagram transport protocol without TCP's delivery and ordering guarantees.", level: "Intermediate" },
        { term: "Socket", def: "A software endpoint used by a process or runtime to communicate over a network.", level: "Intermediate" },
        { term: "HTTP", def: "An application protocol that exchanges requests and responses using methods, status codes, headers, and content.", level: "Intermediate" },
        { term: "REST-style API", def: "An API design that models resources and applies consistent HTTP semantics to their representations.", level: "Advanced" },
        { term: "Serialization", def: "Converting structured in-memory data to bytes or text for storage or communication.", level: "Intermediate" },
        { term: "Protocol Buffers", def: "A schema-based binary serialization format with generated code and compatibility rules.", level: "Advanced" },
        { term: "Idempotency", def: "A property where repeating an operation with the same key does not duplicate its intended effect.", level: "Advanced" }
      ]
    },
    {
      id: "complexity-and-sorting-tradeoffs", level: "Advanced", title: "Compare algorithm growth and sorting trade-offs",
      outcome: "Read a Big-O growth chart, include extra memory in an estimate, and choose a sorting approach based on its guarantees.",
      explanation: "Big-O describes how resource use grows as input size increases; it is not a stopwatch prediction. For n values, log n grows slowly, n log n is common for efficient comparison sorting, and n squared can become expensive. Space complexity counts additional storage under a stated convention. Sorting choices involve more than speed: stability, worst-case bounds, extra storage, input order, and mutation of the original data all matter. A library sort is usually preferable unless the requirement calls for a specific guarantee or learning implementation.",
      example: "Approximate dominant work (log base 2; operations, not seconds):\nitems n | log2 n | n log2 n | n^2\n10      | 3.3    | 33       | 100\n100     | 6.6    | 664      | 10,000\n1,000   | 10     | 9,966    | 1,000,000\n\nSort trade-offs (typical textbook algorithms):\nmerge sort: O(n log n) time, O(n) extra space, stable\nheap sort:  O(n log n) worst-case time, O(1) extra space, not stable\nquick sort: O(n log n) average, O(n^2) worst case; implementation details vary",
      practice: "A service must preserve the input order of equal-priority records and handle large input predictably. Identify which guarantee matters, state a candidate sort, and include its time and extra-space costs. Then estimate how a nested pairwise scan changes when n is multiplied by ten.",
      question: "Why should an algorithm explanation state assumptions such as average-case versus worst-case behavior?",
      answer: "The same algorithm or data structure can have different growth bounds under different inputs or implementation guarantees, so assumptions make the performance claim meaningful.",
      choices: ["The same algorithm or data structure can have different growth bounds under different inputs or implementation guarantees, so assumptions make the performance claim meaningful.", "Big-O gives exact milliseconds only when the hardware is known.", "Worst-case and average-case costs are always identical.", "Extra memory does not depend on the chosen algorithm."],
      glossaryTerms: [
        { term: "Big-O notation", def: "A way to describe an upper growth bound for resource use as input size increases.", level: "Intermediate" },
        { term: "Space complexity", def: "How additional memory requirements grow with input size under stated assumptions.", level: "Intermediate" },
        { term: "Stable sort", def: "A sort that preserves the relative order of records whose sort keys compare equal.", level: "Intermediate" },
        { term: "Worst-case complexity", def: "A bound on resource use for the most costly inputs of a given size.", level: "Advanced" }
      ]
    },
    {
      id: "defensive-coding-and-security", level: "Advanced", title: "Defend program boundaries against unsafe input",
      outcome: "Validate data at trust boundaries, apply context-appropriate protections, and keep secrets out of source and logs.",
      explanation: "Treat browser forms, files, environment values, and API responses as untrusted until their shape and allowed values are checked. Validation should enforce the application's rules and size limits. For SQL, use bound parameters instead of building a query by concatenating untrusted input. For HTML, use text-safe output such as DOM textContent or a trusted sanitizer for deliberately supported rich text; context-aware encoding is essential. In C, check buffer sizes and bounds before writing. Keep credentials in an approved runtime secret store, grant only needed access, rotate them when exposed, and never commit or log them. Common web risk classes include XSS and SQL injection; no single checklist replaces a threat model and layered controls.",
      example: "Browser JavaScript (syntax-checked; walkthrough-only here; requires #message):\nconst message = document.querySelector(\"#message\");\nconst untrustedText = new URLSearchParams(location.search).get(\"message\") ?? \"\";\nmessage.textContent = untrustedText; // render as text, not parsed HTML\n\nSQL pattern (pseudocode; bind syntax depends on the database library):\nquery(\"SELECT id FROM users WHERE email = ?\", [email])\n\nSecret rule: read a runtime-provided credential; never print or commit its value.",
      practice: "For a profile form, list the input fields, type/range/length checks, safe display rule, database parameter binding, and log fields. Explain which controls mitigate XSS, SQL injection, buffer overflows, and credential exposure.",
      question: "Why does input validation alone not replace parameterized SQL queries or context-aware output encoding?",
      answer: "Validation checks allowed data, while parameterization and output encoding preserve the meaning of data in the specific interpreter or output context.",
      choices: ["Validation checks allowed data, while parameterization and output encoding preserve the meaning of data in the specific interpreter or output context.", "A valid email can never contain characters meaningful to a query or page.", "Output encoding is only needed for C buffers.", "Prepared statements make secret storage unnecessary."],
      glossaryTerms: [
        { term: "Trust boundary", def: "A point where data enters from a less-controlled source and must be checked before use.", level: "Intermediate" },
        { term: "Cross-site scripting (XSS)", def: "A vulnerability where attacker-controlled content is interpreted as executable script in a user's page context.", level: "Advanced" },
        { term: "SQL injection", def: "A vulnerability where untrusted input changes the structure or meaning of a database query.", level: "Advanced" },
        { term: "Prepared statement", def: "A database operation that keeps query structure separate from bound input values.", level: "Intermediate" },
        { term: "Secret management", def: "Protecting credentials and keys through restricted access, safe storage, rotation, and careful handling.", level: "Advanced" },
        { term: "Buffer overflow", def: "Writing beyond a buffer's allocated bounds, which can corrupt data or affect program control.", level: "Advanced" }
      ]
    },
    {
      id: "testing-tdd-and-regression", level: "Advanced", title: "Design tests with boundaries and feedback loops",
      outcome: "Use red-green-refactor, boundary-value analysis, focused test doubles, and regression cases to build confidence in behavior.",
      explanation: "A unit test checks a small behavior in isolation; integration tests check component boundaries. In test-driven development, write a failing behavior check (red), make the smallest change that passes it (green), then improve structure while keeping tests green (refactor). Boundary-value analysis checks values just below, at, and just above a rule boundary, plus empty, minimum, maximum, and invalid cases. Use mocks or fakes at slow or nondeterministic boundaries such as a clock or remote service, but do not mock every internal method: tests should still protect real behavior and contracts. Keep a regression test for each repaired defect.",
      example: "Pseudocode test plan (not a framework-specific test file):\nRule: score from 0 through 100 passes at 60 or higher\nCases: -1 -> invalid; 0 -> false; 59 -> false; 60 -> true; 61 -> true; 100 -> true; 101 -> invalid\nRed: run the 60 case against the buggy rule and observe failure\nGreen: change only the comparison to match the inclusive rule\nRefactor: improve names while rerunning the same suite",
      practice: "Write one failing regression test for a boundary bug. Add one fake clock or fake network response only if the function depends on that external behavior. Explain why each test protects a public behavior instead of an implementation detail.",
      question: "What should happen to a test that exposed a real bug after the code is repaired?",
      answer: "Keep it as a regression test so a later change is checked against the repaired behavior.",
      choices: ["Keep it as a regression test so a later change is checked against the repaired behavior.", "Delete it because a passing test cannot catch a future regression.", "Replace it with a mock of every private helper.", "Change its expected value to whatever the new code prints."],
      glossaryTerms: [
        { term: "Test-driven development", def: "A short development cycle that starts with a failing test, adds the behavior, then refactors under passing tests.", level: "Intermediate" },
        { term: "Boundary-value analysis", def: "Selecting tests at and near the edges of input rules where defects commonly occur.", level: "Intermediate" },
        { term: "Test double", def: "A substitute such as a fake or mock used to control an external dependency in a test.", level: "Intermediate" },
        { term: "Regression test", def: "A retained check that guards against a previously fixed defect returning.", level: "Intermediate" }
      ]
    },
    {
      id: "modular-design-and-solid", level: "Advanced", title: "Refactor toward clear module boundaries",
      outcome: "Recognize code smells, assign responsibilities, and use SOLID principles as design questions rather than rigid rules.",
      explanation: "A code smell is a warning that change may be difficult, not proof that code is wrong. Repeated business rules, long functions with unrelated reasons to change, hidden global state, and tests tied to implementation are useful signals. Single Responsibility asks whether a module has one coherent reason to change; Open/Closed asks whether new behavior can often be added without rewriting stable rules; Liskov Substitution concerns whether a subtype preserves the expectations of its base contract; Interface Segregation favors small client-relevant interfaces; Dependency Inversion keeps high-level policy from depending directly on volatile details. Apply these ideas when they clarify the design. Small modules with explicit inputs, outputs, and dependency boundaries are easier to test. Preserve observable behavior during refactoring and avoid abstraction for its own sake.",
      example: "Before (responsibilities mixed):\nroute handler -> parse request -> enforce order rule -> write SQL -> format response\n\nAfter (one possible boundary):\nhandler -> validate/translate request -> order service -> storage interface -> database adapter\n\nThe order service depends on a small storage contract; tests can supply a fake. This is a design sketch, not a required framework layout.",
      practice: "Choose a long function with duplicated rules. Name its public contract, one responsibility that could move behind a small interface, and the regression tests needed before extraction. Identify which SOLID principle helps explain the change and one abstraction you should avoid adding.",
      question: "What is a safe refactor expected to preserve?",
      answer: "The observable behavior promised by the public contract, while improving the internal structure.",
      choices: ["The observable behavior promised by the public contract, while improving the internal structure.", "Every internal variable name and file boundary.", "The exact execution time on every machine.", "A specific number of classes or interfaces."],
      glossaryTerms: [
        { term: "Code smell", def: "A design signal that code may be harder to understand, change, or test, without proving it is defective.", level: "Intermediate" },
        { term: "Single Responsibility Principle", def: "A design guideline that a module should have one coherent reason to change.", level: "Advanced" },
        { term: "Open/Closed Principle", def: "A design guideline to make common extensions possible without repeatedly rewriting stable behavior.", level: "Advanced" },
        { term: "Liskov Substitution Principle", def: "A subtype should preserve the behavioral expectations callers rely on from its base contract.", level: "Advanced" },
        { term: "Interface Segregation Principle", def: "Clients should not depend on operations they do not use.", level: "Advanced" },
        { term: "Dependency Inversion Principle", def: "A design guideline that stable high-level policy should depend on abstractions rather than volatile implementation details.", level: "Advanced" },
        { term: "Module boundary", def: "A separation that defines which operations and data one part of a system exposes to another.", level: "Intermediate" },
        { term: "Refactoring", def: "Changing internal structure while preserving the behavior callers rely on.", level: "Intermediate" }
      ]
    }
  ];
  const html = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[character]);

  Object.values(CODECADEMY_COURSES).forEach((course) => {
    const entries = lessons.map((source) => {
      const walkthroughLesson = course.catalog?.executionMode === "walkthrough" && source.id === "first-editor-and-file";
      const item = walkthroughLesson ? {
        ...source,
        title: "Save a file and follow its setup guide",
        explanation: "A text editor stores source code in a file. Save your changes, then use the language's documented browser, compiler, interpreter, or IDE. This project does not execute this track, so its Run button is disabled.",
        example: "edit source -> save file -> read setup guide -> open browser or run language tool -> inspect result",
        practice: "Find the official setup guide linked in a lesson and name the tool you would use to open or run its example.",
        question: "Why save a source file before previewing or running it?",
        answer: "The browser or language tool reads the saved file, so unsaved edits may not be part of the version being checked.",
        choices: [
          "The browser or language tool reads the saved file, so unsaved edits may not be part of the version being checked.",
          "Saving makes the program correct automatically.",
          "Every added track can run inside this project's local runner.",
          "A terminal permanently changes the source code when it runs."
        ]
      } : source;
      return ({
      id: course.id + "-foundation-" + item.id,
      level: item.level || "Beginner",
      title: item.title,
      badge: item.level === "Advanced" || item.level === "Expert" ? "SUPPLEMENTAL · ENGINEERING FOUNDATIONS" : "SUPPLEMENTAL · NO EXPERIENCE NEEDED",
      assessmentOnly: true,
      knowledgeTopic: true,
      foundationsTopic: true,
      learningTopics: [item.outcome],
      glossaryTerms: item.glossaryTerms || [],
      practiceTask: item.practice,
      tasks: [],
      starterCode: "",
      narrative: "<p><strong>Learning goal:</strong> " + html(item.outcome) + "</p>" +
        "<section><h4>Understand the idea</h4><p>" + html(item.explanation) + "</p></section>" +
        "<section><h4>Worked example</h4><pre><code>" + html(item.example) + "</code></pre></section>" +
        (item.glossaryTerms?.length ? "<section><h4>Key terms</h4><ul>" + item.glossaryTerms.map((term) => "<li><strong>" + html(term.term) + ":</strong> " + html(term.def) + "</li>").join("") + "</ul></section>" : "") +
        "<section><h4>Try it yourself</h4><p>" + html(item.practice) + "</p><details><summary>Show the self-check answer</summary><p><strong>" + html(item.question) + "</strong></p><p>" + html(item.answer) + "</p></details>",
      assessment: [{ prompt: item.question, choices: item.choices, answer: item.choices.indexOf(item.answer), explanation: item.answer }]
    });
    });
    const beginnerEntries = entries.filter((entry) => entry.level !== "Advanced" && entry.level !== "Expert");
    const engineeringEntries = entries.filter((entry) => entry.level === "Advanced" || entry.level === "Expert");
    course.units.push({
      id: course.id + "-coding-foundations",
      title: "Supplemental: Coding Foundations — Start from Zero",
      supplemental: true,
      lessons: beginnerEntries
    });
    if (engineeringEntries.length) course.units.push({
      id: course.id + "-engineering-foundations",
      title: "Supplemental: Advanced Systems and Engineering Foundations",
      supplemental: true,
      lessons: engineeringEntries
    });
  });
})();
