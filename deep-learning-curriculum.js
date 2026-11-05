/*
 * First-batch depth reviews for the original language tracks.
 * This data module enriches existing lessons without changing their IDs,
 * saved progress keys, or course registration shape.
 */
(() => {
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>\"']/g, (character) => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"
  })[character]);

  const reviews = {
    "typescript-path-first-code": {
      language:"TypeScript",
      mentalModel:"Treat a variable name as a label for a value, and treat the type annotation as a promise the TypeScript checker verifies before JavaScript is produced. The annotation helps the author and tools reason about the program; it is not a runtime wrapper around the string or number.",
      behavior:"The file is type-checked first. The JavaScript runtime then evaluates the two declarations from top to bottom and calls console.log with their current values. TypeScript annotations are erased during compilation, so JavaScript itself does not recheck them when a value arrives from a file, form, or network.",
      why:"A typed declaration catches mismatches close to where they are written and makes editor feedback useful. In a tiny script, inference can be clearer than repeating an obvious type; explicit types become more useful at public boundaries and when a value's intended shape is not obvious.",
      trace:["The checker confirms that greeting is a string and lessons is a number.","The emitted JavaScript binds greeting to the text Hello, world! and lessons to the number 1.","console.log reads both values and writes: Hello, world! 1."],
      risks:["const prevents rebinding this name, but it does not make an object stored in the variable deeply immutable.","A type annotation does not validate untrusted JSON at runtime; later lessons add parsing and validation at boundaries.","Do not insert untrusted text as HTML just because its TypeScript type is string."],
      practice:"Change the greeting and count, predict the exact output, then make one deliberate type mismatch and observe the compiler message before restoring the correct type.",
      hint:"Keep the string assigned to greeting and the number assigned to lessons. Read the first compiler diagnostic and identify the value whose type conflicts with its annotation.",
      check:"The program prints the changed values in order; the intentional mismatch is rejected by the type checker; restoring the matching types makes the lesson checks pass.",
      connection:"You need no prior coding knowledge. The next function and decision lessons reuse named values; the workflow-engine capstone later relies on typed values to make invalid states harder to represent.",
      code:"The lesson's existing TypeScript starter and runner checks remain in place."
    },
    "python-path-first-code": {
      language:"Python",
      mentalModel:"A variable is a name bound to an object, not a labeled box that permanently owns a value. Assignment makes a name refer to an object; later assignment can bind the name to a different object.",
      behavior:"Python executes the module's statements in order. The first assignment binds greeting to a string and the second binds lessons to an integer. print receives two arguments, converts them for display, separates them with a space by default, and ends the line with a newline.",
      why:"print is a quick way to observe a small program while learning. As programs grow, functions should return values so other code can use them; printing is an output side effect and is not a substitute for returning a result.",
      trace:["After the first assignment, greeting refers to the text Hello, world!.","After the second assignment, lessons refers to the integer 1.","print(greeting, lessons) writes Hello, world! 1 and then a newline."],
      risks:["The names are dynamically bound, so Python does not reject a later incompatible reassignment before the program runs.","print(1, 2) is not the same as returning a pair; print returns None.","A value that looks numeric but came from input is still text until it is parsed and validated."],
      practice:"Change the greeting and count, predict the displayed line, then assign a new string to lessons and explain why Python allows the assignment but a later arithmetic operation may fail.",
      hint:"Track the object currently bound to each name. The print call displays values; it does not change their types.",
      check:"The output contains both current values separated by the default space; your explanation distinguishes display from a function result.",
      connection:"This begins the async-ingestion project with simple values. Later functions, collections, and input-validation lessons show how names and objects move through a data pipeline.",
      code:"The lesson's existing Python starter and runner checks remain in place."
    },
    "sql-path-first-query": {
      language:"SQL",
      mentalModel:"A query describes the result you want from a set of rows. Think of SELECT as choosing columns (projection) and FROM as naming the relation to read; the database engine decides how to retrieve that result.",
      behavior:"The SQLite engine parses the statement, resolves the table and column names, reads qualifying rows, and returns the requested columns. The configured learners fixture contains Ada Lovelace | London, Grace Hopper | New York, and Alan Turing | Manchester, so this query returns those three names and cities. It does not promise row order without ORDER BY.",
      why:"Selecting only needed columns makes a query's output contract clearer and can reduce data transferred or read. SELECT * is handy for exploration, but explicit column lists are safer for application code when table schemas evolve.",
      trace:["FROM learners identifies the table as the source.","SELECT name, city asks for those two column values from each source row.","SQLite returns Ada Lovelace | London, Grace Hopper | New York, and Alan Turing | Manchester; without ORDER BY their row order is unspecified."],
      risks:["Duplicate source rows remain duplicate result rows unless the query deliberately removes them.","An empty table produces an empty result, not an error.","A later user-provided filter must use bound parameters; concatenating untrusted text into SQL can allow injection.","Without ORDER BY, never rely on the observed order from one run."],
      practice:"Filter the fixture to New York and Manchester, then order the results by name. Predict which two rows remain and their order before running the query.",
      hint:"Use WHERE city IN ('New York', 'Manchester') and ORDER BY name. Keep the selected column list explicit.",
      check:"The result contains Alan Turing | Manchester followed by Grace Hopper | New York; the filter keeps both requested cities and ORDER BY name defines their order.",
      connection:"No prior programming is required. The next lessons add conditions and aggregation; the booking-system capstone later combines filters, constraints, joins, and transactions.",
      code:"This lesson already uses the local SQLite runner; run the query against its sample table and inspect the result rows."
    },
    "rust-path-first-code": {
      language:"Rust",
      mentalModel:"A binding gives a value a name. Rust infers the type of this string literal as a borrowed string slice (&str); let makes the binding immutable unless mut is written.",
      behavior:"The compiler checks syntax, types, and ownership before execution. At runtime main begins, initializes greeting, and the println! macro formats the value and writes one line to standard output. The literal is valid for the whole program, so this first example does not need an owned String.",
      why:"Immutable-by-default bindings make accidental changes less likely and let the compiler reason about data flow. Use String when a program needs owned, growable text; use &str for borrowed text such as a literal or a view into a String.",
      trace:["main is the executable entry point.","let greeting = ... binds greeting to a string slice containing Hello, world!.","println! substitutes that value for {} and writes Hello, world! followed by a newline.","Returning from main ends the process successfully."],
      risks:["let does not mean the value can never be changed through any other reference; it prevents reassignment through this binding.","A String and an &str have different ownership and storage behavior even though both represent UTF-8 text.","If formatting braces are literal text, escape them as {{ or }} in format strings."],
      practice:"Change the message, then replace the literal with a String created using String::from. Predict the output and explain why the owned String is useful when text must grow or be stored.",
      hint:"Keep greeting in main and pass it to println! with a format placeholder. String::from creates owned text; the printed characters should stay the same.",
      check:"Both versions print the exact message, and the changed version uses String::from without moving unrelated code outside main.",
      connection:"The first program establishes main, bindings, and output. Later ownership and borrowing lessons explain why Rust distinguishes String from &str; the bounded job-runtime capstone uses those rules for safe shared work.",
      code:"The lesson's existing Rust source checks and runtime test are available when the Rust toolchain is installed."
    },
    "go-path-first-code": {
      language:"Go",
      mentalModel:"A declaration creates a name with one statically checked type. The short declaration operator := asks the compiler to infer that type from the initial value; it does not make the variable dynamically typed.",
      behavior:"Go compiles the package, starts at main.main, evaluates the short declaration, and calls fmt.Println. Println formats its arguments separated by spaces and adds a newline. The import makes the fmt package name available in this file.",
      why:"Short declarations keep local code compact while retaining compile-time type checks. Use a const for a value that must not be reassigned, and use an explicit declaration when it makes a boundary or zero value clearer.",
      trace:["package main marks this as an executable package.","The import binds the package name fmt to the formatting library.","main starts; greeting is declared as a string with :=.","fmt.Println writes Hello, world! followed by a newline."],
      risks:[":= is for declarations inside functions; package-level declarations use var or const.","After inference, greeting remains a string and cannot be assigned an integer.","Unused local variables are compile errors, which is useful feedback but can surprise beginners."],
      practice:"Change the greeting and print a second value. Then try assigning an integer to greeting and read the compiler error; restore the string and use const for a fixed lesson count.",
      hint:"Keep declarations inside main. Use fmt.Println with separate values to see Go's default spacing.",
      check:"The output contains the updated values in order; the invalid assignment fails compilation; the corrected declaration builds again.",
      connection:"The following Go lessons reuse package imports and local values in functions and slices. Those ideas feed the resilient aggregation API project, where explicit errors and concurrency matter.",
      code:"The lesson's existing Go starter and runner checks remain in place when Go is installed."
    },
    "javascript-path-first-code": {
      language:"JavaScript",
      mentalModel:"A variable name is a binding to a runtime value. const prevents assigning a different value to that binding; it does not freeze an object stored there.",
      behavior:"JavaScript evaluates the declarations from top to bottom. Node.js then evaluates the console.log arguments from left to right and writes their displayed values. JavaScript is dynamically typed, so these declarations do not ask a separate static type checker to validate the values first.",
      why:"const is a good default when the binding itself should not be reassigned, because it communicates intent and catches accidental reassignment. Use let when a later assignment is part of the design; avoid var in new code because its function-scoped behavior is easier to misread.",
      trace:["greeting is bound to a string and lessons to the number 1.","console.log reads greeting first, then lessons.","The Node.js runner displays Hello, world! 1 on one line."],
      risks:["const object = {count: 1} still allows object.count = 2; const protects the binding, not nested state.","JavaScript's number type cannot exactly represent every large integer; later lessons cover safe integer boundaries.","When outputting untrusted data in a web page, use textContent or safe templating rather than innerHTML."],
      practice:"Change both values and predict the Node output. Then bind an object with const, change one property, and explain which operation is allowed and which would reassign the binding.",
      hint:"Keep the object binding declared with const. Mutating its property and assigning a new object to the name are different operations.",
      check:"The scalar output matches your prediction; changing the object's property runs, while reassigning the const name throws a TypeError at runtime. Declaring the same const name twice in one scope is instead a SyntaxError.",
      connection:"This starts the offline-search workspace with ordinary values. Functions and arrays turn these values into reusable search behavior; later browser lessons add safe DOM rendering and event handling.",
      code:"The lesson's existing JavaScript task is runnable in the configured Node.js runner."
    },
    "java-path-first-program": {
      language:"Java",
      mentalModel:"A Java source file declares a class, and the runtime starts the public static main method. A variable declaration names both the kind of value and the local name that will refer to it.",
      behavior:"javac checks and compiles Main.java into bytecode. The Java Virtual Machine loads the class, calls main, creates a String reference for greeting, and invokes println to write the line. Because the public class is named Main, the source file is conventionally Main.java.",
      why:"Declared types let the compiler reject incompatible assignments before the program runs. The class-and-main structure adds ceremony to a tiny example, but it gives larger programs a predictable place for methods and types.",
      trace:["The compiler checks that Main contains a valid entry-point signature.","The JVM calls Main.main with an array of command-line arguments.","main binds greeting to the immutable String value Hello, world!.","System.out.println writes the value and a newline; main then returns."],
      risks:["String is a reference type, but this variable cannot be used before it is initialized.","Java's type check does not prove that external file or network data is valid.","Changing the public class name without renaming the file can cause a compiler error in the usual file-based workflow."],
      practice:"Change the greeting and add an int lesson count, print both, and predict the output. Then assign text to the int and read the compile error before correcting it.",
      hint:"Keep the declarations inside main. Use + only for this simple display; later lessons introduce formatting and domain objects.",
      check:"Main.java compiles, the output contains the changed greeting and count, and the deliberate type mismatch is rejected by javac.",
      connection:"This introduces Java's class and entry point. The next lessons add fields, methods, and collections; the asynchronous report-service capstone uses those concepts with tests and deployment.",
      code:"Use the existing Java task and local runner when a compatible JDK is installed."
    },
    "php-path-first-program": {
      language:"PHP",
      mentalModel:"The dollar sign marks a variable name. Assignment binds that name to a value, while the dot operator concatenates values into one string for echo to write.",
      behavior:"The PHP interpreter reads the opening tag, executes each statement in order, and sends the concatenated text to standard output (or the response body in a web request). When concatenating the integer 1 with a string, PHP converts the integer to text for the result.",
      why:"echo is a simple way to observe a script or produce response text. Concatenation makes conversion and ordering visible; interpolation is often more readable for simple strings, while templates are better for larger HTML output.",
      trace:["$greeting receives the string Hello, world!.","$lessons receives the integer 1.","The dot operators join the greeting, a space, and the count as text.","echo writes Hello, world! 1 without adding its own newline."],
      risks:["PHP permits dynamic value types and coercion, so validate values where external input enters the program.","Text safe for a terminal is not automatically safe for an HTML response; escape for the output context.","The missing newline is intentional for echo; use a line-ending choice appropriate to the output medium."],
      practice:"Add a course name and include all three values in the output. Predict the exact spacing, then make the count originate as text and compare the result.",
      hint:"Place a literal space between the concatenated values. Keep each variable's `$` prefix when reading it.",
      check:"The output includes the greeting, course, and count in the requested order; the script has no unintended missing or doubled spaces.",
      connection:"This is the first step in the tenant-safe payment workflow. Later lessons separate request data from validated domain values and teach context-specific output escaping.",
      code:"The existing PHP example is runnable when the PHP runtime is installed."
    },
    "cpp-path-first-program": {
      language:"C++",
      mentalModel:"The compiler needs declarations for the library facilities you use. A local variable has a type and a lifetime; std::string owns its text for this scope, while std::cout is a stream that receives output operations.",
      behavior:"The compiler processes the include directives, compiles main, and links the standard library. At runtime main constructs greeting, sends its characters and then a newline character to std::cout, and returns status 0. The local string is destroyed when main exits.",
      why:"std::string manages text storage for you, which is safer and clearer than fixed character arrays for ordinary application text. `\\n` writes a newline; std::endl also flushes the stream, which is unnecessary after every ordinary line and can reduce output performance in loops.",
      trace:["The included headers declare std::cout and std::string.","main creates greeting with the text Hello, world!.","operator<< sends the string and newline to standard output in order.","return 0 reports successful process completion."],
      risks:["A string can be empty; printing it with a newline is still valid.","C++ type safety does not make unchecked indexing or dangling references safe; later ownership and lifetime lessons address those risks.","Do not confuse a program's exit status with text it prints."],
      practice:"Change the message, append a second line, and compare `\\n` with std::endl in a loop. Explain why flushing each iteration may be slower than buffering output.",
      hint:"Use `std::cout << ... << '\\n';` and keep the stream operations in the order you want them displayed.",
      check:"The program compiles and prints both lines in order; its successful exit status remains separate from those lines.",
      connection:"The first program introduces the standard library and local object lifetime. Later containers, algorithms, and RAII lessons reuse those ideas in the stable event-processing library capstone.",
      code:"The lesson's existing C++ checks run when the configured C++ compiler is installed."
    },
    "csharp-path-first-program": {
      language:"C#",
      mentalModel:"A local variable is a typed name in a method. The using directive lets this file refer to Console without writing its full namespace; it does not create a disposable-resource scope in this example.",
      behavior:"The .NET SDK compiles the source, then the runtime calls Main. The assignment stores a reference to a string value, and Console.WriteLine writes its characters followed by a newline. The string is immutable, so changing the message means binding another value rather than editing its characters in place.",
      why:"Explicit types make a beginner's intent visible and let the compiler catch incompatible assignments. C# can infer local types with var when the initializer makes the type clear; var still has one compile-time type and is not dynamic typing.",
      trace:["using System makes Console available by its short name.","Program.Main begins execution.","greeting refers to the string Hello, world!.","Console.WriteLine writes the greeting and a newline, then Main returns."],
      risks:["A string variable can be null unless nullable-reference analysis and the code's contract rule it out; type annotations do not validate external input.","Changing `string` to `var` does not make the variable change type later.","Console output is not the same as returning a value to a caller."],
      practice:"Change the greeting and add an integer lesson count, then print them with interpolation. Predict the exact line and try assigning a Boolean to the integer variable to inspect the compiler feedback.",
      hint:"Use `$\"...{lessons}...\"` for interpolation. Keep the count declared as int so the compiler can check it.",
      check:"The output contains the updated greeting and count, and the invalid Boolean assignment is rejected during compilation.",
      connection:"This establishes a .NET entry point and typed local values. Later methods, records, and async lessons feed the streaming import service capstone.",
      code:"Run the existing C# lesson checks when the .NET SDK is installed."
    },
    "ruby-topic-beginner-01": {
      language:"Ruby",
      mentalModel:"A Ruby file can start executing at the top level; it does not need an explicit main function. puts is a method that converts the supplied value to text and writes a line to standard output.",
      behavior:"Ruby evaluates the puts call from left to right. The string literal is created, passed to puts, and written with a trailing newline. The process then reaches the end of the file and exits successfully.",
      why:"puts is simple for human-readable command-line output and for checking a value while learning. Use print when a line should continue without an automatic newline; use a method return when another part of the program needs the value.",
      trace:["Ruby creates the string Hello, Ruby!.","The puts method receives that string.","puts writes the characters and a line ending; the script ends."],
      risks:["An empty string is still a value; puts on it writes a blank line.","p is useful for debugging because it prints a representation, which can include quotes around strings; it is not the same presentation as puts.","Do not treat terminal escaping rules as HTML escaping when output is later embedded in a web page."],
      practice:"Change the message and compare puts with print. Predict whether a following puts appears on the same line or the next line, then run both versions.",
      hint:"puts adds a newline to an ordinary string; print does not. Run the two calls in sequence to see the difference.",
      check:"The output matches the predicted line breaks, and you can explain the distinction between displayed output and a returned value.",
      connection:"This is the entry point for the Ruby summary-helper project. The next lessons add names, input, conditions, and methods that turn output into reusable behavior.",
      code:"The existing Ruby greeting task can run when Ruby is installed."
    },
    "ruby-topic-beginner-02": {
      language:"Ruby",
      mentalModel:"A local variable is a name referring to an object. Ruby infers the object's runtime class from the assigned value; the variable name itself does not declare a permanent static type.",
      behavior:"Ruby evaluates the right side of `=` first, binds name to the String object, then evaluates the concatenation expression. String#+ requires another string and returns a new combined string; puts writes that result with a newline.",
      why:"A name makes a value reusable and gives later code a readable handle. Concatenation is explicit, while interpolation such as `\"Welcome, #{name}!\"` is often easier to maintain when a message contains several values.",
      trace:["The assignment binds name to the text Ada.","The first string is evaluated, then name is read.","String#+ produces Welcome, Ada! as a new string.","puts writes that result and a newline."],
      risks:["Replacing name with an integer still succeeds, but concatenating that integer with a String raises TypeError.","The `+` expression creates a result string; repeated concatenation in a large loop can allocate many temporary strings.","Interpolation converts values to text, so validate and escape values separately when generating HTML or SQL."],
      practice:"Change the name and rewrite the message with interpolation. Then try a numeric name and decide whether to convert it or reject it as invalid input.",
      hint:"Use `#{name}` inside a double-quoted string. The interpolation syntax evaluates the expression and inserts its text.",
      check:"Both names display correctly with interpolation, and your program has a deliberate policy for a non-string value.",
      connection:"This value binding is reused by Ruby methods and hashes. The summary-helper project later transforms collections of named records rather than printing one hard-coded name.",
      code:"The existing variable lesson practice remains linked to the Ruby runner when available."
    },
    "ruby-topic-beginner-03": {
      language:"Ruby",
      mentalModel:"External input begins as text. Parsing is a boundary operation that either produces a number or raises an error; it does not prove that the number is acceptable for your application's rule.",
      behavior:"Integer(text, 10) parses a base-10 whole number. For `42` it returns the Integer 42. For `four` it raises ArgumentError; unless the code rescues that specific expected error, execution stops before later statements run.",
      why:"Parsing once at the boundary prevents later calculations from repeatedly guessing what a string means. Rescue a specific parse error where you can give the user a useful correction; let unrelated programming defects remain visible.",
      trace:["With text set to `42`, Integer(text, 10) returns 42 and the success branch can use it.","With text set to `four`, conversion raises ArgumentError before an integer is assigned.","A rescue for ArgumentError can report invalid input and allow the program to continue; a broad rescue could hide unrelated bugs."],
      risks:["Zero and negative integers are valid parses even if a later business rule rejects them.","A decimal such as `4.5` is not an integer and raises ArgumentError.","For monetary values, do not silently convert arbitrary text to Float; choose a decimal representation and validate currency rules."],
      practice:"Run the starter once with `42` and once with `four`. Keep the invalid case from crashing, report the invalid value, and then add a separate rule that rejects negative counts.",
      hint:"Wrap Integer(text, 10) in begin/rescue ArgumentError. Put range validation after parsing so syntax errors and domain-rule failures stay distinct.",
      check:"The valid input produces 42, the invalid input produces a clear message without a stack trace, and a negative parsed value is rejected by a separate rule.",
      connection:"This is the first boundary-validation lesson. Later exception and JSON lessons reuse the pattern; the summary-helper project uses validated counts when it aggregates records.",
      workedCode:"text = STDIN.gets\nif text.nil?\n  puts \"No input.\"\nelse\n  begin\n    count = Integer(text.strip, 10)\n    puts \"Count: #{count}\"\n  rescue ArgumentError\n    puts \"Enter a whole number.\"\n  end\nend",
      starterCode:"text = STDIN.gets\nif text.nil?\n  puts \"No input.\"\nelse\n  begin\n    # Parse text as a base-10 integer and print Count: <value>.\n  rescue ArgumentError\n    # Print a clear invalid-input message.\n  end\nend\n",
      solutionCode:"text = STDIN.gets\nif text.nil?\n  puts \"No input.\"\nelse\n  begin\n    count = Integer(text.strip, 10)\n    puts \"Count: #{count}\"\n  rescue ArgumentError\n    puts \"Enter a whole number.\"\n  end\nend\n",
      task:{text:"Read one line, parse it as a base-10 integer, print the value on success, and rescue ArgumentError with a clear message.",hint:"Check whether STDIN.gets returned nil, then use Integer(text.strip, 10) inside begin/rescue ArgumentError. Try `42`, `four`, and empty input.",test:(source) => /Integer\s*\(\s*text\.strip\s*,\s*10\s*\)[\s\S]*rescue\s+ArgumentError/.test(source.replace(/#.*$/gm, ""))},
      tests:[{name:"prints a parsed integer",stdin:"42\n",expectedOutput:"Count: 42"},{name:"handles malformed text",stdin:"four\n",expectedOutput:"Enter a whole number."},{name:"handles missing input",stdin:"",expectedOutput:"No input."}]
    },
    "c-topic-beginner-01": {
      language:"C",
      mentalModel:"C source is text that must be translated before the computer can execute it. A compiler checks and translates source; a linker connects the compiled code to required libraries; the resulting executable is a separate program.",
      behavior:"The compiler processes stdio.h so puts is declared, compiles main, and links the program. When the executable starts, main calls puts, which writes Hello, C! and a newline. Returning 0 from main reports success to the operating system; it does not print the digit zero.",
      why:"A compile step catches many declaration and type errors before execution and produces a native executable. This gives control and portability, but a successful compile is not proof that memory accesses, inputs, or program logic are safe.",
      trace:["The preprocessor includes the standard I/O declaration from stdio.h.","The compiler checks and translates `int main(void)` and its body; the linker produces an executable.","The operating system starts that executable at main.","puts writes the greeting plus a newline; return 0 signals normal completion."],
      risks:["Use `int main(void)` for a program that takes no arguments; `void main` is not the standard C form.","A compile error means the executable was not successfully produced, so there is nothing new to run.","The exit code is a separate signal from standard output; automated tools use it to detect success or failure."],
      practice:"Change the greeting and compile again. Then deliberately misspell puts, observe the compiler diagnostic, fix it, and confirm both the text and exit status.",
      hint:"Keep the declaration for puts by including stdio.h and keep the call inside main. Compile the corrected source before running it.",
      check:"The corrected executable prints the requested message with one newline and exits with status 0; the misspelled version fails during compilation.",
      connection:"This establishes the C build-and-run cycle. The next lessons add formatted values and bounded input; the native-helper capstone later depends on explicit interfaces and ownership rules.",
      code:"Use the existing C task and runner when a compatible C compiler is installed."
    },
    "c-topic-beginner-02": {
      language:"C",
      mentalModel:"A declaration tells the compiler the type and storage for a value. printf is a variadic function: it receives a format string plus additional arguments, and the format specifier tells it how to interpret each argument.",
      behavior:"The assignment stores integer 3 in count. printf scans the format string, replaces `%d` with the corresponding int argument, and writes the result plus the explicit `\\n` newline. The compiler cannot generally check that a runtime format string matches every variadic argument.",
      why:"Formatted output is flexible and widely used in C, but each conversion must match the actual promoted argument type. A small mismatch can cause undefined behavior instead of a helpful error, so keep formats literal and review them carefully.",
      trace:["count is initialized with the int value 3.","printf receives a literal format string and count as the next argument.","`%d` consumes count as an int and produces the characters Count: 3.","`\\n` moves later terminal output to a new line."],
      risks:["Passing a double for `%d`, or an int for `%f`, is undefined behavior; printf does not perform a safe conversion for you.","A zero value prints as 0 and a negative int includes its minus sign.","Never pass untrusted text as the format string (`printf(user_text)`); use a constant format such as `printf(\"%s\", user_text)`."],
      practice:"Print a positive, zero, and negative count. Then print a floating-point value with the correct conversion, and explain why changing only the format token is not a conversion operation.",
      hint:"Match each placeholder with the declared C type and pass arguments in the same order. Use a fixed format string.",
      check:"Each output matches its value; the integer uses `%d`, a double uses `%f`, and user text is passed as data rather than as the format.",
      connection:"This extends the first compile-and-run lesson with types and a library call. Later input and bounds lessons matter for the native helper, where external data must not control formatting or memory access.",
      code:"The existing C task uses a local compiler when available; compiler diagnostics and runtime output are different feedback."
    },
    "c-topic-beginner-03": {
      language:"C",
      mentalModel:"A character array is a fixed-capacity region of memory. fgets is given that capacity so it stops before writing beyond the buffer. It returns the buffer when it reads at least one byte, even if the final line ends at EOF without a newline; it returns NULL if EOF arrives before any byte or a read error occurs.",
      behavior:"With stdin set to `Ada` followed by a newline, fgets stores `A`, `d`, `a`, the newline, and a terminating null byte. With `Ada` followed directly by EOF, it returns the partial line without a newline. strcspn finds the first carriage-return or newline if one exists; replacing it with `\\0` terminates the C string. printf then treats the buffer as text with `%s`.",
      why:"fgets is a safer starting point than an unbounded read because the destination capacity is explicit. It does not validate the name, remove line endings, or prove the whole input fit; those policies remain the program's responsibility.",
      trace:["The program reserves 32 bytes for name.","fgets reads at most 31 input bytes and adds a terminating null byte. EOF before any byte returns NULL and prints No input; EOF after some bytes returns that partial line.","strcspn locates a line ending when present. The program rejects more than 30 data bytes and replaces an included line ending with a null terminator.","printf receives a constant format string and the validated name as data, then prints Hello, Ada!."],
      risks:["If the user types more than the accepted length, fgets may read only a prefix; detect this rather than silently treating a truncated name as complete.","EOF after some bytes is a valid partial final line; do not treat every missing newline as empty input.","If the newline is not removed, later output can contain an unexpected blank line.","A char array is not automatically safe Unicode text; this example limits bytes, not user-perceived characters.","Always check fgets before using the array, because on NULL the buffer is not a valid new input string."],
      practice:"Complete the starter to read at most 30 input bytes, remove CR/LF when present, print a greeting for a valid line, report EOF before any bytes, and reject longer input. Try `Ada` with a newline, `Ada` ending directly at EOF, empty input, and an overlong line.",
      hint:"Use `fgets(name, sizeof name, stdin)`, check its return value, find the line ending with strcspn, and compare the data length with the documented limit before printing. A nonempty final line can end at EOF without a newline.",
      check:"`Ada` prints `Hello, Ada!` whether or not it ends in a newline; empty input prints `No input.`; a line longer than 30 bytes prints `Name too long.` without reading beyond the array.",
      connection:"This applies the first memory-boundary rule in C. Later pointer, ownership, and sanitizer lessons build on it; the native helper capstone needs the same explicit length and failure contracts.",
      starterCode:"#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char name[32];\n    /* Read a bounded line, check it, and print a greeting. */\n    return 0;\n}\n",
      solutionCode:"#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char name[32];\n    if (fgets(name, sizeof name, stdin) == NULL) {\n        puts(\"No input.\");\n        return 0;\n    }\n    size_t length = strcspn(name, \"\\r\\n\");\n    if (length > sizeof name - 2) {\n        puts(\"Name too long.\");\n        return 0;\n    }\n    name[length] = '\\0';\n    printf(\"Hello, %s!\\n\", name);\n    return 0;\n}\n",
      task:{text:"Read a bounded line with fgets, handle EOF, remove a line ending, reject names over 30 bytes, and print the accepted name with a constant printf format.",hint:"Check `fgets(...) != NULL` before using name; use strcspn for CR/LF and pass the name as the `%s` argument.",pattern:/fgets\s*\(\s*name\s*,\s*sizeof\s+name\s*,\s*stdin\s*\)[\s\S]*strcspn\s*\(\s*name[\s\S]*printf\s*\(\s*\"Hello, %s!\\n\"\s*,\s*name\s*\)/},
      tests:[{name:"reads a line and removes its newline",stdin:"Ada\n",expectedOutput:"Hello, Ada!"},{name:"handles EOF before reading a name",stdin:"",expectedOutput:"No input."},{name:"rejects input over 30 bytes",stdin:"1234567890123456789012345678901\n",expectedOutput:"Name too long."}]
    }
  };

  const rubyCountReview = reviews["ruby-topic-beginner-03"];
  rubyCountReview.task.text = "Read one line, parse a base-10 integer, reject a negative count with a separate domain-rule message, and rescue ArgumentError for malformed text.";
  rubyCountReview.practice = "Run the starter with `42`, `-1`, and `four`. Keep malformed input from crashing, then reject a negative parsed count using a separate rule after parsing.";
  rubyCountReview.check = "The valid input prints Count: 42; -1 is parsed but rejected by the separate nonnegative rule; `four` prints a clear message without a stack trace.";
  rubyCountReview.trace.push("With `-1`, parsing succeeds and returns an Integer; the separate business-rule check rejects it without mislabeling valid syntax as a parse error.");
  rubyCountReview.workedCode = `text = STDIN.gets
if text.nil?
  puts "No input."
else
  begin
    count = Integer(text.strip, 10)
    if count.negative?
      puts "Count must be nonnegative."
    else
      puts "Count: #{count}"
    end
  rescue ArgumentError
    puts "Enter a whole number."
  end
end`;
  rubyCountReview.starterCode = `text = STDIN.gets
if text.nil?
  puts "No input."
else
  begin
    count = Integer(text.strip, 10)
    if count.negative?
      # Report a domain-rule error.
    else
      puts "Count: #{count}"
    end
  rescue ArgumentError
    # Report malformed text.
  end
end
`;
  rubyCountReview.solutionCode = `text = STDIN.gets
if text.nil?
  puts "No input."
else
  begin
    count = Integer(text.strip, 10)
    if count.negative?
      puts "Count must be nonnegative."
    else
      puts "Count: #{count}"
    end
  rescue ArgumentError
    puts "Enter a whole number."
  end
end
`;
  rubyCountReview.tests.push(
    {name:"accepts zero as nonnegative",stdin:"0\n",expectedOutput:"Count: 0"},
    {name:"rejects a negative value by a separate rule",stdin:"-1\n",expectedOutput:"Count must be nonnegative."}
  );
  rubyCountReview.task.hint = "Check whether STDIN.gets returned nil, parse with Integer(text.strip, 10), then apply count.negative? before success. Keep rescue ArgumentError focused on malformed text.";

  reviews["c-topic-beginner-03"].tests.splice(1, 0, {
    name:"accepts a partial final line without newline",
    stdin:"Ada",
    expectedOutput:"Hello, Ada!"
  });
  const cNameInput = reviews["c-topic-beginner-03"];
  cNameInput.task.text += " Reject a blank name and distinguish an input read error from ordinary EOF.";
  cNameInput.task.hint += " Check for a zero length before printing.";
  cNameInput.practice += " Also reject a line containing only its newline as an empty name.";
  cNameInput.practice += " If fgets fails because the stream has an error, report that separately from EOF.";
  cNameInput.hint += " Use ferror(stdin) to distinguish a read error from EOF.";
  cNameInput.check += " A blank line prints `Name cannot be empty.`; a stream error prints a separate `Input error.` message.";
  cNameInput.solutionCode = cNameInput.solutionCode.replace(
    "    if (length > sizeof name - 2) {",
    "    if (length == 0) {\n        puts(\"Name cannot be empty.\");\n        return 0;\n    }\n    if (length > sizeof name - 2) {"
  );
  cNameInput.solutionCode = cNameInput.solutionCode.replace(
    "        puts(\"No input.\");",
    "        if (ferror(stdin)) {\n            fputs(\"Input error.\\n\", stderr);\n            return 1;\n        }\n        puts(\"No input.\");"
  );
  cNameInput.tests.splice(2, 0, {
    name:"rejects an empty name",
    stdin:"\n",
    expectedOutput:"Name cannot be empty."
  });

  const reviewScope = ["beginner-friendly mental model", "language behavior and evaluation", "use and trade-offs", "step-by-step trace", "misconceptions and boundaries", "language-specific transfer practice", "course and project connections"];
  const reviewedExampleMethods = {
    "javascript-path-first-code":"runtime-executed",
    "sql-path-first-query":"runtime-executed",
    "ruby-topic-beginner-03":"walkthrough-reviewed",
    "c-topic-beginner-03":"walkthrough-reviewed"
  };
  const addSection = (item) => {
    const trace = item.trace.map((step) => `<li>${escapeHtml(step)}</li>`).join("");
    const risks = item.risks.map((risk) => `<li>${escapeHtml(risk)}</li>`).join("");
    const example = item.workedCode
      ? `<h3>Boundary-aware worked version</h3><pre><code>${escapeHtml(item.workedCode)}</code></pre>`
      : "";
    return `<section class="lesson-depth-review"><h2>Deeper understanding · ${escapeHtml(item.language)}</h2>
      <h3>Core mental model</h3><p>${escapeHtml(item.mentalModel)}</p>
      <h3>What the language does</h3><p>${escapeHtml(item.behavior)}</p>
      <h3>Why use this approach</h3><p>${escapeHtml(item.why)}</p>
      <h3>Trace it step by step</h3><ol>${trace}</ol>${example}
      <h3>Misconceptions and boundaries</h3><ul>${risks}</ul>
      <h3>Apply it in code</h3><p><strong>Task:</strong> ${escapeHtml(item.practice)}</p>
      <p><strong>Hint:</strong> ${escapeHtml(item.hint)}</p>
      <p><strong>Check:</strong> ${escapeHtml(item.check)}</p>
      <p><strong>Runner:</strong> ${escapeHtml(item.code)}</p>
      <h3>Where this leads</h3><p>${escapeHtml(item.connection)}</p></section>`;
  };

  Object.entries(reviews).forEach(([lessonId, item]) => {
    const course = CODECADEMY_COURSES[lessonId.split("-")[0]];
    const lesson = course?.units.flatMap((unit) => unit.lessons).find((candidate) => candidate.id === lessonId);
    if (!lesson) return;
    lesson.narrative = `${lesson.narrative || ""}${addSection(item)}`;
    lesson.depthReview = {
      status:"deep-reviewed",
      batch:"beginner-foundations-2026-11",
      reviewedAt:"2026-11-05",
      scope:reviewScope
    };
    lesson.exampleReview = reviewedExampleMethods[lessonId]
      ? {status:"reviewed",verification:reviewedExampleMethods[lessonId],...(lessonId === "sql-path-first-query" ? {runtime:"Node 24.21.0 node:sqlite"} : {})}
      : {status:"pending"};
    lesson.practiceTask = item.practice;
    if (item.starterCode) {
      lesson.starterCode = item.starterCode;
      lesson.solutionCode = item.solutionCode;
      lesson.runnerMode = "native";
      lesson.sourceCheckOnly = false;
      lesson.stdin = item.language === "Ruby" ? "42\n" : (item.language === "C" ? "Ada\n" : "");
      lesson.behavioralTests = item.tests;
      lesson.tasks = [{
        id:`${lesson.id}-deep-practice`,
        text:escapeHtml(item.task.text),
        hint:escapeHtml(item.task.hint),
        test:(source) => {
          if (typeof item.task.test === "function") return item.task.test(source);
          item.task.pattern.lastIndex = 0;
          const codeWithoutComments = item.language === "Ruby"
            ? source.replace(/#.*$/gm, "")
            : item.language === "C"
              ? source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, "")
              : source;
          return item.task.pattern.test(codeWithoutComments);
        }
      }];
    }
  });

  // Every required instructional lesson receives an explicit audit state. The
  // course coverage module turns these records into reviewed and remaining IDs.
  for (const course of Object.values(CODECADEMY_COURSES)) {
    for (const lesson of course.units.flatMap((unit) => unit.lessons)) {
      if (lesson.assessmentOnly || lesson.projectCheckpoint) continue;
      if (!lesson.depthReview) lesson.depthReview = { status:"needs-review", reason:"Not included in the first depth-review batch." };
      if (!lesson.exampleReview) lesson.exampleReview = {status:"pending"};
    }
  }
})();
