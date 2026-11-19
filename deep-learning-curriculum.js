/*
 * Language-track depth reviews, including beginner-foundations and
 * core-mechanics batches, with alternate transfer examples awaiting audit.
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

  const coreMechanicsReviews = {};
  const pendingTransfer = (alternateExample, rubric) => ({
    alternateExample, rubric, exampleReview:"pending", rubricReview:"pending"
  });
  const makeCoreReview = (language, mentalModel, behavior, why, trace, workedCode, risks, practice, hint, check, connection, alternateExample, rubric) => ({
    language,
    batch:"core-mechanics-2026-11",
    mentalModel,
    behavior,
    why,
    trace,
    workedCode,
    risks,
    practice,
    hint,
    check,
    connection,
    code:"This depth example is walkthrough-only. Keep the lesson's existing starter, runner configuration, and checks unchanged.",
    transferReview:pendingTransfer(alternateExample, rubric)
  });

  Object.assign(coreMechanicsReviews, {
    "typescript-complete-additional-2": makeCoreReview(
      "TypeScript",
      "An if chain evaluates conditions from top to bottom and takes the first true branch. Type annotations constrain the inputs at compile time, while the comparisons themselves run as ordinary JavaScript.",
      "For each call, JavaScript evaluates weight <= 0, then weight <= 5 only if the first test was false; a return exits the function immediately.",
      "Explicit ordered branches make ranges readable. For many named cases, a discriminated union and switch can be easier to extend; validate external numbers before relying on a declared type.",
      ["band(0) satisfies weight <= 0 and returns invalid.","band(5) fails the first comparison and satisfies weight <= 5, so returns small.","band(5.01) fails both comparisons and reaches large."],
      "function band(weight: number): string {\n  if (weight <= 0) return \"invalid\";\n  if (weight <= 5) return \"small\";\n  return \"large\";\n}\nconsole.log([0, 5, 5.01].map(band).join(\" \"));",
      ["A boundary of 5 belongs to the second branch because the operator is <=.","NaN makes both comparisons false and would be labeled large; validate with Number.isFinite at an untrusted boundary.","Changing branch order can make a later range unreachable."],
      "Implement a temperature label with invalid values, cold values through 10 degrees, and warm values above 10; test -1, 10, and 10.1.",
      "Write the invalid and lower-bound cases first. Include the exact boundary in the lower range with <=.",
      "The outputs are invalid, cold, and warm for -1, 10, and 10.1; NaN is rejected rather than silently treated as warm.",
      "Prerequisite: typescript-path-first-code. Capstone: typescript-path-typed-taskboard-capstone uses guarded state transitions.",
      "function fee(cents: number): number {\n  if (cents < 0) return 0;\n  if (cents <= 500) return 25;\n  return 50;\n}\nconsole.log([500, 501].map(fee).join(\" \"));",
      ["Handle the negative boundary before nonnegative fee bands.","The value 500 maps to 25 and 501 maps to 50.","Keep the branch order and output type explicit."]
    ),
    "typescript-complete-additional-1": makeCoreReview(
      "TypeScript",
      "A function call binds each argument position to its matching parameter, then the function evaluates its body and returns one value of the declared return type. A type signature is checked before runtime but does not validate network or form data.",
      "The call passes 80 to price and 25 to percent; the expression runs left to right under normal arithmetic precedence and returns 60.",
      "A pure function makes a rule reusable and easy to test. A function that prints instead of returning couples calculation to output and is harder to compose.",
      ["The call binds price = 80 and percent = 25.","The body computes 80 - (80 * 25 / 100), which is 60.","The returned number is passed to console.log."],
      "function discountedPrice(price: number, percent: number): number {\n  if (price < 0 || percent < 0 || percent > 100) throw new RangeError(\"invalid discount\");\n  return price - price * percent / 100;\n}\nconsole.log(discountedPrice(80, 25));",
      ["Arguments are positional here; swapping two same-typed numbers can compile but change meaning.","The annotation does not reject NaN or Infinity at runtime.","Floating-point currency can produce rounding errors; production money often uses integer minor units or a decimal type."],
      "Write a function that applies a percentage discount, rejects invalid inputs, and returns the discounted amount without printing inside the function.",
      "Guard the input contract first, then return the calculation; keep console.log at the call site.",
      "A 25 percent discount on 80 returns 60; 100 percent returns 0; negative prices and percentages above 100 throw.",
      "Prerequisite: typescript-path-first-code. Capstone: typescript-path-typed-taskboard-capstone separates domain calculations from rendering.",
      "function minutes(totalSeconds: number): number {\n  if (!Number.isInteger(totalSeconds) || totalSeconds < 0) throw new RangeError(\"invalid duration\");\n  return Math.floor(totalSeconds / 60);\n}\nconsole.log(minutes(125));",
      ["Bind the seconds argument to the correct parameter and reject invalid input.","Return 2 for 125 seconds without printing inside the function.","Keep the function's declared parameter and return types accurate."]
    ),
    "ts-2-1": makeCoreReview(
      "TypeScript",
      "An array stores an ordered sequence, and filter creates a new array containing values that pass its predicate. ReadonlyArray prevents mutation through that TypeScript view, but it is a compile-time restriction rather than runtime freezing.",
      "filter visits each reading in order and tests celsius >= 20; map then projects the retained readings to their day names; join combines those names.",
      "Filter and map state intent directly and avoid manual index bookkeeping. A loop is clearer when the calculation has multiple side effects or must stop early.",
      ["The source contains Mon 18, Tue 21, and Wed 20.","filter keeps Tue and Wed because both temperatures are at least 20.","map selects the names, and join produces Tue, Wed."],
      "type Reading = { day: string; celsius: number };\nconst readings: ReadonlyArray<Reading> = [\n  { day: \"Mon\", celsius: 18 }, { day: \"Tue\", celsius: 21 }, { day: \"Wed\", celsius: 20 }\n];\nconsole.log(readings.filter(item => item.celsius >= 20).map(item => item.day).join(\", \"));",
      ["A filter predicate must return a boolean; a mistaken truthy expression can retain unintended rows.","ReadonlyArray does not freeze the underlying array for other aliases or JavaScript callers.","An empty input correctly produces an empty result; do not assume an element exists at index zero."],
      "From a readonly list of products, create a new list of names for products costing at least 100 cents; include the exact 100-cent boundary.",
      "Use filter for price >= 100, then map to name. Do not mutate the source.",
      "The product at exactly 100 cents is included, cheaper items are excluded, and the original list remains in the same order.",
      "Prerequisite: typescript-path-first-code. Capstone: typescript-path-typed-taskboard-capstone uses typed collections for task state.",
      "const levels: readonly number[] = [2, 5, 8];\nconst high = levels.filter(level => level >= 5);\nconsole.log(high.join(\" \"));",
      ["Keep the source collection unchanged.","Include 5 because the predicate uses an inclusive boundary.","Return the retained values in their original order."]
    ),
    "py-1-2": makeCoreReview(
      "Python",
      "An if/elif/else chain checks conditions in order and runs only the first matching suite. Python truthiness can shorten conditions, but explicit comparisons make numeric boundaries easier to audit.",
      "For each weight, Python compares <= 0; only if false does it compare <= 5. return exits the function, and the loop invokes it once per tuple element.",
      "Branches express mutually exclusive policy ranges. Keep input validation separate from classification so malformed data is not confused with a valid category.",
      ["For 0, weight <= 0 is true and band returns invalid.","For 5, the first test is false and the elif test is true, so band returns small.","For 5.1, both tests are false and the final return yields large."],
      "def band(weight):\n    if weight <= 0:\n        return \"invalid\"\n    elif weight <= 5:\n        return \"small\"\n    return \"large\"\n\nfor value in (0, 5, 5.1):\n    print(band(value))",
      ["The order matters: a broad condition placed first can swallow narrower branches.","False, None, and zero are all falsey, but they are not interchangeable domain values.","Non-finite floats such as nan pass neither comparison and need explicit validation if possible."],
      "Write a temperature classifier for below zero, 0 through 10 inclusive, and above 10; check -1, 0, 10, and 10.1.",
      "Use if / elif / else and test the two values exactly on the boundaries.",
      "The four values produce freezing, mild, mild, warm; each value reaches one branch only.",
      "Prerequisite: python-path-first-code. Capstone: python-path-python-taskcli-capstone uses explicit branches for command outcomes.",
      "def shipping(cost):\n    if cost < 0:\n        return \"invalid\"\n    elif cost <= 20:\n        return \"standard\"\n    return \"oversize\"\n\nprint(shipping(20), shipping(20.01))",
      ["Reject negative input before ordinary ranges.","Treat 20 as standard and 20.01 as oversize.","Return the label instead of printing inside shipping."]
    ),
    "python-complete-additional-1": makeCoreReview(
      "Python",
      "A call evaluates its arguments, binds them to parameters, and executes the function body in a new local scope. return sends a value back; printing is a separate side effect.",
      "The positional argument is bound to name, then strip returns a trimmed string. The conditional expression selects the trimmed name or fallback, and the caller prints the result.",
      "Small functions isolate a rule and make it testable. Keyword-only parameters make optional policy choices explicit; avoid global state when the result can be returned.",
      ["The first call binds name to two spaces around Mira and fallback keeps its default.","strip produces Mira, which is truthy, so that value is returned.","The second call strips to an empty string and returns Guest; print displays Mira Guest."],
      "def display_name(name: str, *, fallback: str = \"Guest\") -> str:\n    clean = name.strip()\n    return clean if clean else fallback\n\nprint(display_name(\"  Mira  \"), display_name(\" \"))",
      ["A mutable default such as [] is created once and can leak state between calls.","Type hints are not runtime validation; a non-string value may not have strip.","Forgetting return yields None even if the function printed the expected text."],
      "Define a function that accepts a title and keyword-only fallback, trims whitespace, and returns the fallback for blank input.",
      "Use a local cleaned value, then return one of two strings; test normal and whitespace-only input.",
      "The function returns a trimmed title for ordinary text and the chosen fallback for blank text; it does not print internally.",
      "Prerequisite: python-path-first-code. Capstone: python-path-python-taskcli-capstone uses return values to separate domain logic from CLI output.",
      "def line_total(unit_price: int, quantity: int) -> int:\n    if unit_price < 0 or quantity < 0:\n        raise ValueError(\"values must be nonnegative\")\n    return unit_price * quantity\n\nprint(line_total(125, 3))",
      ["Bind each argument to the matching parameter.","Reject a negative price or quantity with a clear exception.","Return 375 and keep output at the call site."]
    ),
    "py-2-1": makeCoreReview(
      "Python",
      "A list is an ordered mutable sequence of object references. A comprehension constructs a new list by visiting each source item and keeping only items whose condition is true.",
      "The comprehension evaluates score >= 70 for each score, appends passing values to a new list, then print renders that list.",
      "A comprehension is concise for a direct transformation. Use a regular loop when validation, logging, or multiple steps would make the expression hard to read.",
      ["The source scores are 58, 70, and 91.","58 fails; 70 and 91 pass the inclusive comparison and are appended in order.","The new list is [70, 91]; the source list is unchanged."],
      "scores = [58, 70, 91]\npassing = [score for score in scores if score >= 70]\nprint(passing)",
      ["List copies are shallow: nested mutable objects remain shared.","A slice stop index is excluded, which commonly causes off-by-one mistakes.","Filtering an empty list returns an empty list, not None."],
      "Create a new list of nonnegative temperatures from [-2, 0, 18], keeping zero and preserving order.",
      "Use a comprehension with temperature >= 0; do not remove items while iterating the original list.",
      "The result is [0, 18], while the original list still contains all three values.",
      "Prerequisite: python-path-first-code. Capstone: python-path-python-taskcli-capstone stores and filters task records.",
      "durations = [0, 45, 90]\nminutes = [seconds // 60 for seconds in durations]\nprint(minutes)",
      ["Transform every input value in order.","Use integer floor division so the results are 0, 0, 1.","Leave durations unchanged."]
    ),
    "sql-1-1": makeCoreReview(
      "SQL",
      "WHERE filters rows before the SELECT result is returned. SQL's three-valued logic means a comparison with NULL is unknown, not true or false; use IS NULL when checking missing values.",
      "SQLite evaluates the submitted and score predicates for each row; only rows where both are true remain, then ORDER BY sorts by score descending and learner_id ascending.",
      "Filtering in SQL reduces transferred data and keeps the result contract close to the database. Bind values in application code instead of concatenating user text into a query.",
      ["The CTE supplies Ava 70 submitted, Bo 69 submitted, Cy 95 not submitted, and Dee 88 submitted.","Ava and Dee satisfy both predicates; Bo fails the score bound and Cy fails submitted = 1.","ORDER BY score DESC returns Dee 88 before Ava 70."],
      "WITH attempts(learner_id, score, submitted) AS (\n  VALUES ('Ava', 70, 1), ('Bo', 69, 1), ('Cy', 95, 0), ('Dee', 88, 1)\n)\nSELECT learner_id, score\nFROM attempts\nWHERE submitted = 1 AND score >= 70\nORDER BY score DESC, learner_id ASC;",
      ["A predicate involving NULL is unknown and is filtered out by WHERE.","Without ORDER BY, result order is not guaranteed.","Never build a WHERE clause by concatenating untrusted user input."],
      "Filter orders to paid rows with total_cents >= 500 and sort by total ascending, then order_id.",
      "Keep both predicates in WHERE and list every tie-break column in ORDER BY.",
      "Only paid qualifying rows appear; 500 is included, totals ascend, and ties are stable by order_id.",
      "Prerequisite: sql-path-first-query. Capstone: sql-path-data-modeling-capstone joins and filters related records safely.",
      "SELECT sku, stock FROM inventory WHERE active = 1 AND stock < 5 ORDER BY stock, sku;",
      ["Exclude inactive rows before returning results.","A stock value of 4 is included while 5 is excluded.","Make ties deterministic with sku as a secondary sort."]
    ),
    "sql-2-1": makeCoreReview(
      "SQL",
      "GROUP BY partitions input rows into groups with equal key values; aggregate functions then compute one value per group. HAVING filters groups after aggregation, whereas WHERE filters individual rows before groups form.",
      "SQLite groups the CTE rows by region, computes COUNT and SUM per group, keeps groups whose sum is at least 15, then orders by region.",
      "Aggregation is a set-based summary that avoids fetching every row for application-side counting. Use HAVING for aggregate conditions and preserve the grouping key in the output.",
      ["The sales CTE has N:10, N:20, and S:7.","Grouping yields N with 2 rows and sum 30, and S with 1 row and sum 7.","HAVING removes S; ORDER BY returns the N summary."],
      "WITH sales(region, amount) AS (\n  VALUES ('N', 10), ('N', 20), ('S', 7)\n)\nSELECT region, COUNT(*) AS orders, SUM(amount) AS total\nFROM sales\nGROUP BY region\nHAVING SUM(amount) >= 15\nORDER BY region;",
      ["Putting SUM(amount) in WHERE is invalid because WHERE runs before groups are formed.","COUNT(*) counts rows, while COUNT(column) skips NULL values.","Grouping only by region means distinct regions with equal totals remain separate groups."],
      "Summarize payments by method with row count and total cents; keep methods totaling at least 1000 cents.",
      "Group by method, compute COUNT(*) and SUM(amount_cents), then apply the threshold in HAVING.",
      "Each method appears at most once; only groups at or above 1000 cents remain; count and sum match the fixture rows.",
      "Prerequisite: sql-path-first-query. Capstone: sql-path-sql-retail-capstone uses grouped sales for reports.",
      "SELECT category, AVG(price) AS mean_price FROM products GROUP BY category HAVING COUNT(*) >= 2 ORDER BY category;",
      ["Produce one result per category with its mean price.","Exclude categories represented by fewer than two rows.","Order categories explicitly so output order is defined."]
    ),
    "sql-2-2": makeCoreReview(
      "SQL",
      "An inner join pairs rows whose join keys compare equal. A one-to-many match produces multiple output rows; unmatched rows on either side are absent from an inner join.",
      "SQLite compares each order.customer_id with customers.customer_id, emits matching pairs, and then sorts by order_id.",
      "A join keeps related data relational and lets the database optimize retrieval. Enforce keys and decide deliberately whether unmatched rows should disappear (INNER) or remain (OUTER).",
      ["Customers contains Mina with id 1 and Noor with id 2.","Orders 10 and 11 match customer 1; order 12 references id 3 and has no match.","The inner join returns two Mina rows in order_id order; the unmatched row is omitted."],
      "WITH customers(customer_id, name) AS (\n  VALUES (1, 'Mina'), (2, 'Noor')\n), orders(order_id, customer_id, total) AS (\n  VALUES (10, 1, 20), (11, 1, 5), (12, 3, 9)\n)\nSELECT c.name, o.order_id, o.total\nFROM customers AS c\nINNER JOIN orders AS o ON o.customer_id = c.customer_id\nORDER BY o.order_id;",
      ["Joining on a non-unique key can multiply rows unexpectedly.","INNER JOIN intentionally removes unmatched rows; use LEFT JOIN when preserving left-side rows is required.","NULL join keys do not match each other with ordinary equality."],
      "Join tickets to agents by agent_id and return ticket id and agent name; keep only assigned tickets and order by ticket id.",
      "Use an explicit ON condition and qualify columns with aliases.",
      "Each returned ticket has a matching agent; duplicate assignments create separate result rows; the ticket id order is deterministic.",
      "Prerequisite: sql-1-1. Capstone: sql-path-data-modeling-capstone uses keys to connect normalized tables.",
      "SELECT e.name, d.name AS department FROM employees AS e JOIN departments AS d ON e.department_id = d.id ORDER BY e.name;",
      ["Join using the department key rather than matching display text.","Each employee appears once only if department ids are unique.","Sort by employee name explicitly."]
    )
  });

  Object.assign(coreMechanicsReviews, {
    "rust-complete-additional-2": makeCoreReview(
      "Rust",
      "An if expression evaluates one condition and produces the value of the selected branch. A for loop consumes an iterator; here the fixed-size array is iterated by value because its elements are Copy integers.",
      "main creates each weight in sequence, calls band, and prints the returned string. The first true condition returns immediately; the final expression in each branch has the same &str type.",
      "Returning a category keeps policy separate from output. Use match when the decision is over a closed enum; keep numeric range checks explicit for boundaries.",
      ["weight = 0 meets <= 0 and returns invalid.","weight = 5 misses the first condition and meets <= 5, returning small.","weight = 6 meets neither condition and returns large."],
      "fn band(weight: i32) -> &'static str {\n    if weight <= 0 { \"invalid\" }\n    else if weight <= 5 { \"small\" }\n    else { \"large\" }\n}\n\nfn main() {\n    for weight in [0, 5, 6] {\n        println!(\"{}: {}\", weight, band(weight));\n    }\n}",
      ["An if used as an expression must have branches with compatible types.","The inclusive <= boundary puts 5 in small; replacing it with < changes the contract.","For external numeric data, validate parsing and range before classification."],
      "Classify signed temperatures as below-freezing, mild from 0 through 10, or warm above 10; include -1, 0, 10, and 11.",
      "Use an ordered if expression and make each boundary inclusive or exclusive deliberately.",
      "The four inputs map to below-freezing, mild, mild, and warm, with no overlap or gap.",
      "Prerequisite: rust-path-first-code. Capstone: rust-path-rust-inventory-capstone uses explicit state decisions.",
      "fn priority(points: i32) -> &'static str {\n    if points < 0 { \"invalid\" } else if points >= 100 { \"high\" } else { \"normal\" }\n}\nfn main() { println!(\"{} {}\", priority(-1), priority(100)); }",
      ["Reject negative points before ordinary categories.","Treat 100 as high, using >= at that boundary.","Return a label from the function and keep printing in main."]
    ),
    "rust-path-syntax-control-functions": makeCoreReview(
      "Rust",
      "A function signature declares the names, types, and ownership behavior of its inputs and the type of its result. Borrowing an input with & lets a function inspect it without taking ownership.",
      "checked_area receives two u32 values by copy, calls checked_mul, and returns its Option result; overflow becomes None instead of wrapping or panicking.",
      "A typed return makes failure explicit and testable. Use Result when callers need an error reason; Option suits a simple absent/overflow result.",
      ["checked_area(12, 8) binds width = 12 and height = 8.","checked_mul computes 96 and wraps it in Some.","checked_area(u32::MAX, 2) detects overflow and returns None."],
      "fn checked_area(width: u32, height: u32) -> Option<u32> {\n    width.checked_mul(height)\n}\n\nfn main() {\n    println!(\"{:?} {:?}\", checked_area(12, 8), checked_area(u32::MAX, 2));\n}",
      ["The compiler checks types, but it cannot infer that dimensions must be physically plausible.","Ordinary integer multiplication may panic in debug builds on overflow; use checked arithmetic when overflow is a domain case.","Returning an Option does not explain why the result is absent; use Result when that distinction matters."],
      "Write a function that returns the larger of two borrowed strings without allocating a new String; tie cases should return the first input.",
      "Accept &str parameters and return one of those slices. Compare lengths and use >= for the tie rule.",
      "The function returns a borrowed input, allocates no String, returns the first on equal lengths, and compiles without moving either argument.",
      "Prerequisite: rust-path-first-code. Capstone: rust-path-rust-inventory-capstone uses explicit function contracts and typed outcomes.",
      "fn safe_subtract(balance: u64, amount: u64) -> Option<u64> {\n    balance.checked_sub(amount)\n}\nfn main() { println!(\"{:?} {:?}\", safe_subtract(9, 4), safe_subtract(4, 9)); }",
      ["Use checked_sub so underflow becomes None.","The successful case returns Some(5); the larger subtraction returns None.","Keep the function free of printing and preserve its Option<u64> contract."]
    ),
    "rust-complete-additional-3": makeCoreReview(
      "Rust",
      "Vec<T> owns a growable contiguous sequence of T values. iter borrows its elements, copied turns each borrowed i32 into a value, and collect builds a new vector from the filtered iterator.",
      "The iterator visits 4, 7, and 9 in order; the predicate keeps only values whose remainder modulo 2 is zero; collect allocates the result vector.",
      "A Vec is a practical default for ordered growable data with fast indexing. Use a slice when a function only needs a borrowed view, and a map when lookup by key matters more than order.",
      ["values owns [4, 7, 9].","iter yields shared references; copied yields 4, 7, 9 as i32 values.","filter keeps 4 and collect returns vec![4]; values remains unchanged."],
      "fn main() {\n    let values = vec![4, 7, 9];\n    let evens: Vec<i32> = values.iter().copied().filter(|value| *value % 2 == 0).collect();\n    println!(\"{:?} -> {:?}\", values, evens);\n}",
      ["collect may allocate; do not assume a new vector is free.","An empty vector has no first element; indexing it at zero panics.","Borrowing values with iter prevents mutation of that vector until the borrow ends."],
      "Build a new Vec of nonnegative measurements from [-2, 0, 18], preserving order and leaving the source Vec untouched.",
      "Iterate by reference, filter with >= 0, and collect into Vec<i32>.",
      "The result is [0, 18], the original still contains three values, and no index is used to mutate during iteration.",
      "Prerequisite: rust-path-first-code. Capstone: rust-path-rust-inventory-capstone uses Vec for ordered inventory records.",
      "fn main() {\n    let names = vec![\"maple\", \"oak\", \"elm\"];\n    let short: Vec<&str> = names.iter().copied().filter(|name| name.len() <= 3).collect();\n    println!(\"{:?}\", short);\n}",
      ["Keep only names of length at most 3.","Retain original order and leave names unchanged.","Collect borrowed string slices without cloning the text."]
    ),
    "go-complete-additional-2": makeCoreReview(
      "Go",
      "An if statement evaluates its boolean condition once and executes one branch. A for loop initializes the next value for each iteration; Go has no separate while keyword because for covers that role too.",
      "band compares weight in order and returns at the first matching branch. main visits each slice element once and fmt.Println writes the value and label with spaces.",
      "Early returns keep branches shallow and make the default case visible. Validate parsed input before passing it to domain decisions.",
      ["For 0, weight <= 0 returns invalid.","For 5, the first test fails and weight <= 5 returns small.","For 6, both tests fail and band returns large."],
      "package main\n\nimport \"fmt\"\n\nfunc band(weight int) string {\n    if weight <= 0 { return \"invalid\" }\n    if weight <= 5 { return \"small\" }\n    return \"large\"\n}\n\nfunc main() {\n    for _, weight := range []int{0, 5, 6} {\n        fmt.Println(weight, band(weight))\n    }\n}",
      ["A missing return in a branch can change a total classification function into a partial one.","The range loop's index is discarded with _, but the element is a copy for int values.","Invalid parsed values and valid but out-of-domain values should receive distinct handling."],
      "Classify ages as invalid below 0, child through 12, and teen above 12 through 19; test 0, 12, 13, and -1.",
      "Use early returns for invalid and child cases, then an explicit teen range before the adult default.",
      "The four inputs map to child, child, teen, and invalid; 12 and 13 fall on opposite sides of the intended boundary.",
      "Prerequisite: go-path-first-code. Capstone: go-path-go-jobservice-capstone uses branches for job state and cancellation.",
      "func stockLabel(count int) string {\n    if count < 0 { return \"invalid\" }\n    if count == 0 { return \"empty\" }\n    return \"available\"\n}",
      ["Handle a negative count separately from a legitimate zero.","Return empty for zero and available for positive values.","Use a function return rather than printing from the decision."]
    ),
    "go-complete-additional-3": makeCoreReview(
      "Go",
      "A function declaration states parameter types and one or more result types. Each call creates its own parameter bindings; Go requires the caller to handle every returned result syntactically, including an error or status value.",
      "quotientRemainder checks divisor before division, returns three values on the error branch, and otherwise evaluates integer quotient and remainder.",
      "Multiple returns make a small result and status explicit without exceptions. For richer failure context, Go APIs conventionally return a value plus error.",
      ["The call binds 10 to value and 3 to divisor.","The zero check is false; integer division produces quotient 3 and remainder 1.","The function returns 3, 1, true and fmt.Println displays them separated by spaces."],
      "package main\n\nimport \"fmt\"\n\nfunc quotientRemainder(value, divisor int) (int, int, bool) {\n    if divisor == 0 { return 0, 0, false }\n    return value / divisor, value % divisor, true\n}\n\nfunc main() {\n    q, r, ok := quotientRemainder(10, 3)\n    fmt.Println(q, r, ok)\n}",
      ["Integer division truncates toward zero; it is not floating-point division.","Division by zero must be handled before evaluating / or %.","Ignoring the bool result can make a zero-divisor result look like a valid zero."],
      "Write a function that returns a nonnegative integer's minutes and remaining seconds, plus a bool that is false for negative input.",
      "Return three values: minutes, remainder seconds, and validity. Check negativity before using division.",
      "125 returns 2, 5, true; -1 returns 0, 0, false; the caller handles the status.",
      "Prerequisite: go-path-first-code. Capstone: go-path-go-jobservice-capstone uses clear multi-value results at worker boundaries.",
      "func safeAverage(total, count int) (int, bool) {\n    if count <= 0 { return 0, false }\n    return total / count, true\n}",
      ["Reject a zero or negative count before division.","Return integer average and true for a positive count.","Make failure visible in the bool result."]
    ),
    "go-path-slices-maps-memory": makeCoreReview(
      "Go",
      "A slice is a descriptor over an array, with a pointer, length, and capacity; copying the slice copies that descriptor, not its backing elements. A map is a reference-like lookup structure and map iteration order is unspecified.",
      "The map literal creates two entries. Incrementing counts[\"Ada\"] updates the shared map; reading a missing key returns the element type's zero value, and len reports stored entries.",
      "Slices suit ordered sequences and maps suit key-based lookup. Copy a slice's elements when independent mutation is required; never use map iteration order as presentation order.",
      ["counts starts with Ada:2 and Lin:0, so len is 2.","counts[\"Ada\"]++ changes Ada's value to 3.","The missing key Mira reads as zero; output is 3 0 2."],
      "package main\n\nimport \"fmt\"\n\nfunc main() {\n    counts := map[string]int{\"Ada\": 2, \"Lin\": 0}\n    counts[\"Ada\"]++\n    fmt.Println(counts[\"Ada\"], counts[\"Mira\"], len(counts))\n}",
      ["A nil map can be read but assignment to it panics; initialize before writing.","Two copied slices can still share and mutate the same backing array.","Map iteration order is not stable; sort keys when output needs deterministic order."],
      "Count occurrences of three labels with a map and print the counts for an existing and missing label without ranging over the map.",
      "Initialize with make or a map literal; use the two-result lookup when you must distinguish missing from a stored zero.",
      "Repeated labels increase one count; a missing lookup is zero or reports ok=false; no output depends on map iteration.",
      "Prerequisite: go-path-first-code. Capstone: go-path-go-jobservice-capstone uses maps for keyed job state and slices for ordered work.",
      "func main() {\n    seen := map[string]bool{\"oak\": true}\n    value, ok := seen[\"pine\"]\n    fmt.Println(value, ok, len(seen))\n}",
      ["A missing bool key reads false.","The comma-ok result distinguishes absence from an explicitly stored false.","The map length stays one after a read."]
    ),
    "javascript-complete-additional-3": makeCoreReview(
      "JavaScript",
      "An if/else chain evaluates conditions in order and uses truth conversion for each condition. Numeric decisions should use explicit comparisons and validate NaN or Infinity because both can make range checks misleading.",
      "band first checks Number.isFinite and the lower bound, then tests the upper bound. map calls band once for each array element; join combines the returned strings.",
      "Explicit branches communicate boundary policy. A lookup table may be clearer for finite exact keys, while ranges need ordered conditions.",
      ["band(0) passes the finite test but weight <= 0 returns invalid.","band(5) reaches the second condition and returns small.","band(6) falls through to large; NaN returns invalid at the first condition."],
      "function band(weight) {\n  if (!Number.isFinite(weight) || weight <= 0) return \"invalid\";\n  if (weight <= 5) return \"small\";\n  return \"large\";\n}\nconsole.log([0, 5, 6, NaN].map(band).join(\" \"));",
      ["Loose equality can coerce text into numbers; prefer explicit numeric parsing at input boundaries.","NaN compares false with every relational operator, so a final else may otherwise classify it as a normal value.","A branch condition with assignment or mutation can change the value being classified."],
      "Classify temperatures as invalid when non-finite, freezing below 0, mild from 0 through 10, and warm above 10.",
      "Check Number.isFinite first, then use <= or < so the 0 and 10 boundaries have one clear owner.",
      "NaN and Infinity are invalid; -1 is freezing, 0 and 10 are mild, and 10.1 is warm.",
      "Prerequisite: javascript-path-first-code. Capstone: javascript-path-js-browserboard-capstone uses guarded state transitions.",
      "function rating(score) {\n  if (!Number.isFinite(score) || score < 0 || score > 100) return \"invalid\";\n  if (score >= 80) return \"high\";\n  return \"regular\";\n}\nconsole.log(rating(80), rating(101));",
      ["Reject values outside the inclusive 0-100 domain.","Treat exactly 80 as high.","Return invalid for 101 instead of letting it fall through."]
    ),
    "javascript-path-functions-closures": makeCoreReview(
      "JavaScript",
      "Calling a function evaluates arguments before entering its body, then binds parameter names to those values. return exits with a value; closures retain access to their lexical environment after the outer function returns.",
      "splitDuration first checks that totalSeconds is an integer at least zero. It then creates an object from floor division and remainder; JSON.stringify serializes the object for display.",
      "Pure functions make rules easy to reuse and test. Keep DOM, network, or logging side effects at the edge so calculation can be called from multiple contexts.",
      ["splitDuration receives 125 and passes both validation checks.","Math.floor(125 / 60) is 2 and 125 % 60 is 5.","The function returns {minutes:2, seconds:5}; -1 returns null."],
      "function splitDuration(totalSeconds) {\n  if (!Number.isInteger(totalSeconds) || totalSeconds < 0) return null;\n  return { minutes: Math.floor(totalSeconds / 60), seconds: totalSeconds % 60 };\n}\nconsole.log(JSON.stringify(splitDuration(125)), splitDuration(-1));",
      ["A function that omits return produces undefined even if it logs the desired value.","JavaScript numbers are floating point; integer checks and safe-range checks matter for exact large counts.","Mutating an object argument can affect the caller because objects are passed by sharing a reference."],
      "Write a pure clamp(value, low, high) function that rejects low > high and returns the nearest allowed boundary or the original value.",
      "Check the range definition first, then compare value with low and high; do not print inside clamp.",
      "clamp(12, 0, 10) returns 10, clamp(-1, 0, 10) returns 0, in-range input is unchanged, and reversed bounds throw.",
      "Prerequisite: javascript-path-first-code. Capstone: javascript-path-js-browserboard-capstone separates state rules from DOM rendering.",
      "function safeRatio(numerator, denominator) {\n  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) return null;\n  return numerator / denominator;\n}\nconsole.log(safeRatio(9, 3), safeRatio(9, 0));",
      ["Reject a zero denominator and non-finite inputs.","Return 3 for 9 divided by 3 and null for division by zero.","Keep the function result separate from console output."]
    ),
    "javascript-complete-javascriptCore-1": makeCoreReview(
      "JavaScript",
      "filter and map create new arrays from an iterable array: filter selects elements using a truthy predicate result, then map transforms each selected element. Neither operation mutates the original array unless the callbacks themselves cause side effects.",
      "The filter callback runs on each order and retains paid orders; map then reads their ids in source order; join renders those ids as one string.",
      "Array methods state transformation intent and avoid manual index updates. Use a for loop when early exit, complex accumulation, or stepwise debugging is more important.",
      ["orders contains ids 4 unpaid, 5 paid, and 6 paid.","filter keeps orders 5 and 6 in that order.","map produces [5, 6] and join prints 5, 6."],
      "const orders = [\n  { id: 4, paid: false }, { id: 5, paid: true }, { id: 6, paid: true }\n];\nconst paidIds = orders.filter(order => order.paid).map(order => order.id);\nconsole.log(paidIds.join(\", \"));",
      ["filter returns a new array but the objects inside it are shared references.","An empty array produces an empty result; avoid assuming the first match exists.","Sorting or splicing the source before transforming changes the original data and can surprise other consumers."],
      "From inventory records, return the names of items with quantity greater than zero while preserving the source order and data.",
      "Filter on quantity > 0, then map each retained record to name; do not sort or mutate.",
      "Only positive-quantity items appear, in original order; the inventory array and its records remain unchanged.",
      "Prerequisite: javascript-path-first-code. Capstone: javascript-path-js-browserboard-capstone filters visible tasks without mutating stored state.",
      "const values = [3, 8, 12];\nconst labels = values.filter(value => value >= 8).map(value => \"item-\" + value);\nconsole.log(labels.join(\" \"));",
      ["Keep values at the inclusive 8 boundary and above.","Transform each retained value into its matching label.","Leave the original values array unchanged."]
    )
  });

  Object.assign(coreMechanicsReviews, {
    "java-complete-javaCore-1": makeCoreReview(
      "Java",
      "A method call binds arguments to parameters and begins a new stack frame. The method's if statements evaluate in order; boolean operators such as && short-circuit when the left condition is false.",
      "withinBudget first rejects negative totals, then checks total <= budget. main calls it twice and concatenates the returned booleans into output.",
      "Methods keep a decision reusable and testable. Use an exception for invalid caller input when continuing would violate a contract; use false for an ordinary negative answer.",
      ["withinBudget(50, 50) passes both comparisons and returns true.","withinBudget(51, 50) passes total >= 0 but fails total <= budget, returning false.","withinBudget(-1, 50) returns false at the first condition without needing the budget comparison."],
      "public class Main {\n    static boolean withinBudget(int total, int budget) {\n        return total >= 0 && total <= budget;\n    }\n    public static void main(String[] args) {\n        System.out.println(withinBudget(50, 50) + \" \" + withinBudget(51, 50));\n    }\n}",
      ["Primitive int arguments are passed by value; changing a parameter does not rebind the caller's variable.","&& short-circuits, while & on booleans evaluates both sides.","If the valid range includes negative values, the first condition would encode the wrong domain rule."],
      "Write a method that returns true for a score from 0 through 100 inclusive and false outside the range.",
      "Combine the lower and upper inclusive comparisons with && and test -1, 0, 100, and 101.",
      "Only 0 and 100 are accepted at the endpoints; the method returns a boolean and does not print.",
      "Prerequisite: java-path-first-program. Capstone: java-path-library-capstone uses methods to guard domain transitions.",
      "static boolean isSeatAvailable(int seat, int capacity) {\n    return seat >= 1 && seat <= capacity;\n}",
      ["Use one-based seat numbers and reject zero.","Include the final capacity as available.","Return a boolean that callers can compose."]
    ),
    "java-complete-additional-4": makeCoreReview(
      "Java",
      "A method declaration gives the JVM and compiler a name, parameter types, and a return type. A call evaluates its arguments, creates local parameter bindings, then returns a value to the expression that called it.",
      "isWithinLimit binds value and limit, evaluates both comparisons left to right with short-circuit &&, and returns the result. println observes the returned boolean.",
      "A small method gives one rule a name and lets tests cover boundaries directly. Keep output out of calculation methods when callers may need the result in several contexts.",
      ["The first call binds value 8 and limit 8; both comparisons are true.","The second call binds -1 and 8; value >= 0 is false, so && skips the next comparison.","The method returns true and false, which println renders."],
      "public class Main {\n    static boolean isWithinLimit(int value, int limit) {\n        return value >= 0 && value <= limit;\n    }\n    public static void main(String[] args) {\n        System.out.println(isWithinLimit(8, 8) + \" \" + isWithinLimit(-1, 8));\n    }\n}",
      ["The method signature does not prove the caller supplied a meaningful limit.","Returning a boolean is different from printing a boolean inside the method.","&& short-circuiting can avoid evaluating a later expression that would otherwise fail."],
      "Create a method that converts a nonnegative number of seconds to whole minutes, and rejects negative values with IllegalArgumentException.",
      "Guard the negative boundary before division, then return seconds / 60; test 0, 59, 60, and -1.",
      "0 and 59 return 0, 60 returns 1, and -1 throws before division; output remains in main.",
      "Prerequisite: java-path-first-program. Capstone: java-path-library-capstone uses small methods for checkout rules.",
      "static int safePercent(int part, int whole) {\n    if (whole <= 0 || part < 0) throw new IllegalArgumentException();\n    return part * 100 / whole;\n}",
      ["Reject a nonpositive denominator before division.","Return an integer percentage for a valid nonnegative part.","Keep the method's result available to its caller."]
    ),
    "java-complete-javaCore-3": makeCoreReview(
      "Java",
      "A List preserves element order and permits duplicates; a Set represents uniqueness; a Map associates keys with values. Choosing one makes expected operations and data rules explicit.",
      "Arrays.asList creates an ordered list of three Integer values. The stream visits each score, filter keeps scores >= 70, and collect creates a separate result list.",
      "Use List when sequence and duplicates matter, Set for membership uniqueness, and Map for keyed lookup. A stream pipeline is concise for a simple transformation; a loop may be clearer for stateful logic.",
      ["scores contains 58, 70, and 91 in that order.","filter rejects 58 and retains 70 and 91.","Collectors.toList builds a new list, and println displays [70, 91]."],
      "import java.util.Arrays;\nimport java.util.List;\nimport java.util.stream.Collectors;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> scores = Arrays.asList(58, 70, 91);\n        List<Integer> passing = scores.stream().filter(score -> score >= 70).collect(Collectors.toList());\n        System.out.println(passing);\n    }\n}",
      ["Arrays.asList returns a fixed-size list; adding or removing elements is unsupported.","A stream is consumed once; do not reuse a terminally operated stream.","A Set may discard duplicates and should not be substituted when duplicate entries are meaningful."],
      "From a list of temperatures, create a new list containing values at least zero; preserve duplicates and order.",
      "Use a List<Integer>, filter with >= 0, and collect into a new list.",
      "Zero and duplicate values are retained, negative values are omitted, and the source list is unchanged.",
      "Prerequisite: java-path-first-program. Capstone: java-path-library-capstone uses collections for ordered loans and member lookup.",
      "import java.util.Arrays;\nimport java.util.List;\nimport java.util.stream.Collectors;\n\nList<String> names = Arrays.asList(\"Mina\", \"Bo\", \"Li\");\nList<String> shortNames = names.stream().filter(name -> name.length() <= 2).collect(Collectors.toList());\nSystem.out.println(shortNames);",
      ["Retain names of length at most two, including the boundary.","Preserve input order and duplicates.","Build a result list without changing names."]
    ),
    "php-complete-additional-4": makeCoreReview(
      "PHP",
      "foreach obtains each value from an iterable in order; if then chooses a branch using PHP's boolean conversion. Explicit numeric comparisons avoid relying on loose coercion for policy boundaries.",
      "band receives a float, returns at the first matching branch, and otherwise returns large. foreach calls it for each input and echo writes the label plus a line ending.",
      "Branches express ordered policy clearly. Use match for exact-value choices; for ranges, if/elseif makes inclusive endpoints visible.",
      ["band(0.0) satisfies <= 0 and returns invalid.","band(5.0) misses the first condition and satisfies <= 5, returning small.","band(5.1) reaches the final return and yields large."],
      "<?php\ndeclare(strict_types=1);\n\nfunction band(float $weight): string {\n    if ($weight <= 0) return \"invalid\";\n    if ($weight <= 5) return \"small\";\n    return \"large\";\n}\nforeach ([0.0, 5.0, 5.1] as $weight) {\n    echo band($weight), PHP_EOL;\n}",
      ["Loose comparisons can coerce strings and produce surprising results; validate request values before classification.","A non-finite float such as INF needs explicit handling if external input can produce it.","A missing break is not a switch issue here, but overlapping conditions still make later branches unreachable."],
      "Filter readings into invalid below 0, normal from 0 through 30, and hot above 30; test both exact boundaries.",
      "Use elseif and explicit numeric comparisons; make the decision table before writing the branches.",
      "0 and 30 are normal, -0.1 is invalid, and 30.1 is hot; each value receives one label.",
      "Prerequisite: php-path-first-program. Capstone: php-path-secure-web-capstone validates values before applying business rules.",
      "function seatLabel(int $seat, int $capacity): string {\n    if ($seat < 1) return \"invalid\";\n    if ($seat <= $capacity) return \"available\";\n    return \"outside\";\n}\necho seatLabel(1, 4), \" \", seatLabel(5, 4);",
      ["Reject seat zero before checking capacity.","Treat the upper capacity endpoint as available.","Return the decision for the caller to display."]
    ),
    "php-complete-phpCore-1": makeCoreReview(
      "PHP",
      "A PHP function call evaluates arguments and binds them to parameters in declaration order. A declared return type checks the returned value; strict_types affects scalar argument coercion for calls made from a strict caller file.",
      "lineTotal receives integer cents and quantity, rejects negative values with InvalidArgumentException, multiplies them, and returns an int. The caller echoes the result.",
      "Named function contracts make reusable domain rules clearer than inline expressions. Integer minor units avoid binary floating-point currency rounding.",
      ["The call binds 125 to unitCents and 3 to quantity.","Both values pass the nonnegative checks; multiplication produces 375.","The returned integer reaches echo, which prints 375."],
      "<?php\ndeclare(strict_types=1);\n\nfunction lineTotal(int $unitCents, int $quantity): int {\n    if ($unitCents < 0 || $quantity < 0) {\n        throw new InvalidArgumentException(\"values must be nonnegative\");\n    }\n    return $unitCents * $quantity;\n}\necho lineTotal(125, 3), PHP_EOL;",
      ["strict_types is determined by the calling file for scalar arguments; it is not a substitute for domain validation.","A declared return type does not prevent integer overflow or establish a business limit.","Printing inside the calculation function would make reuse and unit testing harder."],
      "Write a function that returns a nonnegative quantity times unit cents and throws InvalidArgumentException for negative inputs.",
      "Use integer parameters, validate before multiplication, and return the total rather than echoing from the function.",
      "125 cents times 3 returns 375; negative price and negative quantity throw; no output occurs until the caller echoes.",
      "Prerequisite: php-path-first-program. Capstone: php-path-secure-web-capstone uses typed domain functions behind request validation.",
      "function minutes(int $seconds): int {\n    if ($seconds < 0) throw new InvalidArgumentException(\"seconds must be nonnegative\");\n    return intdiv($seconds, 60);\n}\necho minutes(125), PHP_EOL;",
      ["Reject negative seconds before calculating.","Use intdiv to return 2 for 125 seconds.","Keep printing in the caller rather than inside minutes."]
    ),
    "php-complete-additional-3": makeCoreReview(
      "PHP",
      "A PHP array is an ordered map of keys to values, so indexed and associative arrays share one flexible container type. array_filter preserves original keys; array_values reindexes a filtered sequence.",
      "array_filter calls the arrow predicate for each score and keeps values >= 70. array_values resets the retained numeric keys, and implode joins them for display.",
      "PHP arrays are convenient for mixed keyed data, but they carry more overhead than a packed vector. Use a domain object or a database collection when the data has richer invariants.",
      ["scores has keys 0, 1, and 2 mapped to 58, 70, and 91.","array_filter retains key 1 and key 2 because those scores meet the boundary.","array_values makes keys 0 and 1; implode prints 70, 91."],
      "<?php\n$scores = [58, 70, 91];\n$passing = array_values(array_filter($scores, static fn (int $score): bool => $score >= 70));\necho implode(\", \", $passing), PHP_EOL;",
      ["array_filter preserves keys; omitting array_values can create sparse numeric keys.","Loose comparisons may coerce unexpected strings; validate before filtering external data.","An empty filtered result is [], and implode returns an empty string."],
      "From an associative price map, return a reindexed list of product names whose price is at least 100 cents.",
      "Filter entries by their value while retaining key-value pairs, map to keys, then call array_values if sequential indexes are required.",
      "Exactly 100 cents is included, lower prices are omitted, returned names preserve iteration order, and the source map is unchanged.",
      "Prerequisite: php-path-first-program. Capstone: php-path-secure-web-capstone uses arrays for validated request and result data.",
      "<?php\n$stock = [\"oak\" => 0, \"elm\" => 3, \"ash\" => 1];\n$available = array_keys(array_filter($stock, static fn (int $count): bool => $count > 0));\necho implode(\", \", $available), PHP_EOL;",
      ["Remove zero-count entries but retain positive ones.","Return keys, not counts, and preserve their original order.","Do not mutate the source map while filtering."]
    ),
    "cpp-complete-additional-2": makeCoreReview(
      "C++",
      "An if statement evaluates a condition and executes one branch; return exits the current function. Range-based for obtains each array element in sequence, and a const reference avoids copying larger objects when needed.",
      "band compares the integer in order and returns a pointer to a string literal. main iterates the built-in array and streams each value and label.",
      "A total classification function makes callers handle every input. For many symbolic states, enum class plus switch can prevent invalid labels.",
      ["band(0) matches <= 0 and returns invalid.","band(5) misses the first branch and matches <= 5, returning small.","band(6) falls through to large."],
      "#include <iostream>\n\nconst char* band(int weight) {\n    if (weight <= 0) return \"invalid\";\n    if (weight <= 5) return \"small\";\n    return \"large\";\n}\n\nint main() {\n    int weights[] = {0, 5, 6};\n    for (int weight : weights) std::cout << weight << \": \" << band(weight) << '\\n';\n}",
      ["An if chain with reversed tests can make a narrower branch unreachable.","A non-finite floating value would evade ordinary comparisons; validate if using floating inputs.","Returning a pointer to a local std::string would dangle; these string literals have static storage duration."],
      "Classify signed ages as invalid below zero, child through 12, and teen above 12 through 19; test 0, 12, 13, and -1.",
      "Handle negative input first, then use inclusive endpoints that leave no gap.",
      "The four inputs yield child, child, teen, invalid; the function returns a label and does not print.",
      "Prerequisite: cpp-path-first-program. Capstone: cpp-path-inventory-capstone uses branches to classify stock and report states.",
      "const char* stockLabel(int count) {\n    if (count < 0) return \"invalid\";\n    if (count == 0) return \"empty\";\n    return \"available\";\n}",
      ["Distinguish invalid negative stock from legitimate zero.","Return empty exactly at zero and available above zero.","Keep output in the caller, not the classification function."]
    ),
    "cpp-complete-additional-3": makeCoreReview(
      "C++",
      "A function declaration names parameter types and a return type. Parameters passed by value are local copies; const references provide read-only access without copying the referenced object.",
      "clamp first rejects reversed bounds, then returns low, high, or value depending on ordered comparisons. main prints the returned int.",
      "A pure function makes a rule easy to test and reuse. Use an exception for invalid bounds because silently swapping them would conceal a caller error.",
      ["clamp(12, 0, 10) sees valid bounds and value above high, so returns 10.","clamp(-1, 0, 10) returns low, 0.","clamp(4, 0, 10) returns the original value, 4."],
      "#include <iostream>\n#include <stdexcept>\n\nint clamp(int value, int low, int high) {\n    if (low > high) throw std::invalid_argument(\"low exceeds high\");\n    if (value < low) return low;\n    if (value > high) return high;\n    return value;\n}\n\nint main() {\n    std::cout << clamp(12, 0, 10) << '\\n';\n}",
      ["Parameters are copies here, so changing value does not change the caller's integer.","A reference return must not outlive the object it refers to; this function returns by value.","Overflow and invalid ranges are separate concerns; reject reversed bounds before comparisons."],
      "Write a function returning the larger of two const std::string references by const reference; ties should return the first string.",
      "Accept const std::string& parameters and compare length; return one of the arguments without creating a local string.",
      "The longer original string is returned by reference, equal lengths return the first, and no dangling local reference is produced.",
      "Prerequisite: cpp-path-first-program. Capstone: cpp-path-inventory-capstone uses small functions to isolate search and report rules.",
      "#include <stdexcept>\n\nint safePercent(int part, int whole) {\n    if (whole <= 0 || part < 0) throw std::invalid_argument(\"invalid values\");\n    return part * 100 / whole;\n}",
      ["Reject a nonpositive whole before division.","Return an integer percentage for valid inputs.","Use a value return so no reference outlives local state."]
    ),
    "cpp-complete-cppCore-2": makeCoreReview(
      "C++",
      "std::vector owns a contiguous dynamic array and tracks its size separately from capacity. A range-based for reads elements in order; push_back may reallocate storage, invalidating pointers and references to its elements.",
      "The loop visits each score; passing values are appended to a separate vector. The final loop prints the retained scores in order.",
      "Vector is the default sequential container for most workloads because iteration and indexing are efficient. Reserve when a useful size estimate is known; choose a map for key lookup.",
      ["scores contains 58, 70, and 91.","The condition keeps 70 and 91, which are pushed into passing.","The second loop prints 70 then 91; scores remains unchanged."],
      "#include <iostream>\n#include <vector>\n\nint main() {\n    const std::vector<int> scores{58, 70, 91};\n    std::vector<int> passing;\n    for (int score : scores) {\n        if (score >= 70) passing.push_back(score);\n    }\n    for (int score : passing) std::cout << score << ' ';\n    std::cout << '\\n';\n}",
      ["An empty vector has size zero; indexing at size() is out of bounds.","push_back may invalidate iterators and references if capacity grows.","Copying a vector copies its elements; use const reference when only reading a large vector."],
      "Create a new vector of nonnegative measurements from {-2, 0, 18}, preserving order and leaving the source unchanged.",
      "Range-loop through the source and push values >= 0 into a separate vector.",
      "The new vector contains 0 and 18 in order; the original still has three values; no invalid index is accessed.",
      "Prerequisite: cpp-path-first-program. Capstone: cpp-path-inventory-capstone stores ordered inventory records in vectors.",
      "#include <vector>\n\nconst std::vector<int> durations{0, 45, 90};\nstd::vector<int> minutes;\nfor (int seconds : durations) minutes.push_back(seconds / 60);",
      ["Produce one result per source value in the same order.","Use integer division: the results are 0, 0, 1.","Leave durations unchanged."]
    ),
    "csharp-complete-csharpCore-4": makeCoreReview(
      "C#",
      "A switch expression evaluates its input once and selects the first matching pattern arm. Relational patterns allow ordered numeric ranges; the discard arm covers all remaining values.",
      "Classify evaluates score once, then checks < 0, < 60, and finally _. The returned string reaches Console.WriteLine.",
      "A switch expression makes a value-producing decision compact. Use if statements when branches perform multi-step effects or when early exits improve readability.",
      ["classify(-1) matches < 0 and returns invalid.","classify(59) fails the first arm and matches < 60, returning retry.","classify(60) matches the discard arm and returns pass."],
      "using System;\n\nclass Program {\n    static string Classify(int score) => score switch {\n        < 0 => \"invalid\",\n        < 60 => \"retry\",\n        _ => \"pass\"\n    };\n    static void Main() {\n        Console.WriteLine($\"{Classify(59)} {Classify(60)} {Classify(-1)}\");\n    }\n}",
      ["Switch arm order matters when patterns overlap.","The discard arm covers values above the expected business maximum too; validate an upper bound if required.","Pattern matching does not parse or validate raw text from a user."],
      "Classify a score as invalid outside 0 through 100, retry below 60, and pass otherwise; test -1, 0, 59, 60, 100, and 101.",
      "Put invalid lower and upper bounds before the retry/pass split; the final arm should be deliberate.",
      "Only 0 through 100 are valid; 59 retries and 60 passes, with no out-of-range value falling into pass.",
      "Prerequisite: csharp-path-first-program. Capstone: csharp-path-expense-capstone uses pattern matching for validated expense states.",
      "static string Label(int stock) => stock switch {\n    < 0 => \"invalid\",\n    0 => \"empty\",\n    _ => \"available\"\n};",
      ["Keep negative, zero, and positive stock in distinct cases.","Ensure zero maps to empty and negative is never available.","Return the state label without writing output."]
    ),
    "csharp-path-csharp-flow-methods": makeCoreReview(
      "C#",
      "A method signature declares parameter and return types; calling it creates local parameter values and returns control to the caller. A Try-style method uses a bool result for success and out parameters for produced values.",
      "TrySplitDuration initializes both out values, rejects negative input, and on success calculates minutes and seconds with integer division and remainder. Main branches on the returned bool.",
      "A Try pattern represents expected invalid input without exceptions. Use exceptions for violated programming contracts or failures that callers cannot reasonably treat as ordinary alternatives.",
      ["TrySplitDuration(125) sets minutes to 2 and seconds to 5, then returns true.","The caller's if condition is true and prints 2:5.","TrySplitDuration(-1) leaves outputs initialized to zero and returns false."],
      "using System;\n\nclass Program {\n    static bool TrySplitDuration(int totalSeconds, out int minutes, out int seconds) {\n        minutes = 0;\n        seconds = 0;\n        if (totalSeconds < 0) return false;\n        minutes = totalSeconds / 60;\n        seconds = totalSeconds % 60;\n        return true;\n    }\n    static void Main() {\n        if (TrySplitDuration(125, out int minutes, out int seconds))\n            Console.WriteLine($\"{minutes}:{seconds}\");\n    }\n}",
      ["Every out parameter must be assigned before the method returns.","A bool status must be checked; ignoring false can make initialized zero values look valid.","Integer division discards the remainder, which is why seconds also uses %."],
      "Write TryParsePositive that returns false for text that is not a positive integer, and returns the parsed value through an out parameter.",
      "Initialize the out value, use int.TryParse rather than int.Parse, then check parsed > 0.",
      "Valid positive text returns true with its number; malformed, zero, and negative text return false with the out value initialized.",
      "Prerequisite: csharp-path-first-program. Capstone: csharp-path-expense-capstone uses methods to validate and calculate expense records.",
      "static bool TryPercentage(int part, int whole, out int value) {\n    value = 0;\n    if (whole <= 0 || part < 0) return false;\n    value = part * 100 / whole;\n    return true;\n}",
      ["Initialize the out value before any early return.","Reject a nonpositive denominator and negative part.","Return true only after assigning the computed percentage."]
    ),
    "csharp-complete-additional-4": makeCoreReview(
      "C#",
      "List<T> stores an ordered resizable sequence; foreach reads each element without exposing an index. LINQ Where is deferred until enumeration, while ToList executes the query and creates a separate list.",
      "Where tests each score when ToList enumerates the query; values >= 70 are copied into passing. string.Join renders them with comma-space separators.",
      "Use List<T> for ordered mutable data and LINQ for readable transformations. Materialize results when they must be stable or reused; keep a deferred query when it should reflect later source changes.",
      ["scores is [58, 70, 91].","Where retains 70 and 91 when ToList enumerates the query.","passing becomes a separate list and Join prints 70, 91."],
      "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program {\n    static void Main() {\n        var scores = new List<int> { 58, 70, 91 };\n        var passing = scores.Where(score => score >= 70).ToList();\n        Console.WriteLine(string.Join(\", \", passing));\n    }\n}",
      ["A deferred query can observe later mutations to its source before enumeration.","ToList allocates and copies references or values; avoid materializing repeatedly in a loop.","A List can contain duplicates; use HashSet<T> only when uniqueness is the intended rule."],
      "Create a new list of nonnegative measurements from {-2, 0, 18}; preserve order and do not change the source.",
      "Use Where(measurement >= 0) and ToList so the result is materialized.",
      "The result contains 0 and 18 in order, the source remains unchanged, and zero is included.",
      "Prerequisite: csharp-path-first-program. Capstone: csharp-path-expense-capstone filters validated expenses for reports.",
      "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nvar names = new List<string> { \"Mina\", \"Bo\", \"Li\" };\nvar shortNames = names.Where(name => name.Length <= 2).ToList();\nConsole.WriteLine(string.Join(\", \", shortNames));",
      ["Keep names with length at most two, including the boundary.","Preserve the original order and duplicate values.","Materialize a separate list without mutating names."]
    )
  });

  const firstBatchTransfers = {
    "typescript-path-first-code": pendingTransfer(
      "const product: string = \"Compass\";\nconst inStock: boolean = true;\nconsole.log(product, inStock);",
      ["Declare values with the stated string and boolean types.","Print the current values in declaration order.","Explain that the annotations are erased and do not validate runtime input."]
    ),
    "python-path-first-code": pendingTransfer(
      "book = \"Field Guide\"\npages = 48\nprint(book, pages)",
      ["Bind a string and an integer to descriptive names.","print displays both values separated by its default space.","Distinguish printed output from a returned value."]
    ),
    "sql-path-first-query": pendingTransfer(
      "SELECT product, price_cents FROM catalog ORDER BY product;",
      ["Select only product and price_cents from catalog.","Use ORDER BY product to define deterministic output order.","Do not claim a row order when ORDER BY is absent."]
    ),
    "rust-path-first-code": pendingTransfer(
      "fn main() {\n    let city = \"Lima\";\n    let year = 2026;\n    println!(\"{} {}\", city, year);\n}",
      ["Keep execution inside main and use immutable bindings.","Pass both values to println! with matching placeholders.","Describe the inferred &str and integer types."]
    ),
    "go-path-first-code": pendingTransfer(
      "package main\n\nimport \"fmt\"\n\nfunc main() {\n    room := \"A101\"\n    seats := 24\n    fmt.Println(room, seats)\n}",
      ["Declare package main and import fmt.","Infer string and int types with := inside main.","Print the two values with Go's default spacing."]
    ),
    "javascript-path-first-code": pendingTransfer(
      "const attempts = 3;\nlet remaining = attempts - 1;\nconsole.log(\"Remaining:\", remaining);",
      ["Use const for the unchanged count and let for a rebinding-capable name.","Compute the remaining value as 2.","Explain that console.log writes output and returns undefined."]
    ),
    "java-path-first-program": pendingTransfer(
      "public class Main {\n    public static void main(String[] args) {\n        String room = \"A101\";\n        int seats = 24;\n        System.out.println(room + \" \" + seats);\n    }\n}",
      ["Declare values with String and int types inside main.","Use System.out.println to write both values and a newline.","Explain that the JVM begins at the main method."]
    ),
    "php-path-first-program": pendingTransfer(
      "<?php\n$room = \"A101\";\n$seats = 24;\necho $room, \" \", $seats, PHP_EOL;",
      ["Assign the string and integer to PHP variables.","Use echo to display both values in order.","Explain that PHP variables use a dollar sign and echo is a side effect."]
    ),
    "cpp-path-first-program": pendingTransfer(
      "#include <iostream>\n#include <string>\n\nint main() {\n    std::string room = \"A101\";\n    int seats = 24;\n    std::cout << room << ' ' << seats << '\\n';\n    return 0;\n}",
      ["Include the output and string headers and declare main.","Use std::string and int for the values.","Stream both values and a newline to std::cout."]
    ),
    "csharp-path-first-program": pendingTransfer(
      "using System;\n\nclass Program {\n    static void Main() {\n        string room = \"A101\";\n        int seats = 24;\n        Console.WriteLine($\"{room} {seats}\");\n    }\n}",
      ["Declare string and int values inside Main.","Use Console.WriteLine for one output line.","Describe Main as the program entry point."]
    )
  };

  const tsDepthNote = (mentalModel, behavior, why, trace, risk, practice, alternateExample, criterion, workedCode, rubric) => ({
    mentalModel, behavior, why, trace, risk, practice,
    alternateExample: Array.isArray(alternateExample) ? alternateExample.join("\n") : alternateExample,
    criterion, workedCode, rubric
  });
  const typescriptDepthNotes = {
    "ts-1-1":tsDepthNote("A binding names a value; an annotation constrains assignments during checking, while inference records the initializer's type.","The checker analyzes assignments before emit; JavaScript evaluates declarations in order and stores ordinary runtime values.","Inference reduces repetition; explicit annotations help at exported boundaries and make intent reviewable.",["The checker compares each initializer to its declared type.","The runtime binds the string, number, and boolean in order.","console.log reads current values; it prints no type metadata."],"let allows rebinding and an object-valued const would not deeply freeze its object.","Add a typed room code and seat count; deliberately mismatch one value, read the diagnostic, then restore it.",["const room: string = \"B3\";","const seats: number = 18;","console.log(room, seats);"],"Both values print in order; strict checking rejects and then accepts the corrected assignment."),
    "typescript-path-javascript-prerequisites":tsDepthNote("TypeScript control flow is JavaScript control flow with static analysis tracking possible values and bindings along each path.","A lexical block scopes let/const; an if evaluates a condition; a function call binds parameters and returns control with a value.","These rules underlie later APIs; pure return values are easier to test than hidden output effects.",["isPassing binds score to the caller's argument.","score >= 60 produces true at the boundary.","return sends true back; the caller handles output."],"Parameter types do not validate JSON; null/undefined behavior must be part of the contract.","Write an integer-only isAvailable(stock) and test 1, 0, and a fractional value.",["function isAvailable(stock: number): boolean {","  return Number.isInteger(stock) && stock > 0;","}","console.log(isAvailable(1), isAvailable(0));"],"One true and one false boundary result are correct, and invalid stock has an explicit policy."),
    "typescript-complete-typescript-1":tsDepthNote("Problem decomposition separates input, rule, result, and boundary cases before syntax is chosen.","The call binds minutes; division produces a number; Math.floor discards its fraction; return delivers the value to the caller.","A written contract resolves ambiguity and makes tests about requirements rather than code shape.",["135 is bound to minutes.","135 / 60 is 2.25; floor produces 2.","The caller receives and prints 2."],"Flooring a negative value rounds down from zero; the task must define whether negative minutes are invalid.","Plan a bytes-to-kilobytes function and state its rounding, zero, and negative policies before coding.",["function fullBoxes(items: number, perBox: number): number {","  if (!Number.isInteger(items) || items < 0 || perBox <= 0) throw new RangeError(\"invalid count\");","  return Math.floor(items / perBox);","}"],"The input/output rule is stated, and zero plus invalid boundaries have tests."),
    "ts-1-2":tsDepthNote("unknown accepts any value but permits no unsafe operation before narrowing; never means a function cannot complete normally, unlike void.","typeof checks execute at runtime; control-flow analysis narrows inside the branch; throw exits without a normal return.","unknown preserves safety at boundaries, while any removes checking; never and void encode different function outcomes.",["rawPayload begins unknown.","typeof proves string only inside the guarded branch.","throwFatal never reaches a normal continuation."],"typeof null is object; unknown can include null; using any lets unguarded calls compile.","Accept unknown input and uppercase only strings; define a separate function that throws and returns never.",["function label(value: unknown): string {","  return typeof value === \"string\" ? value.toUpperCase() : \"unsupported\";","}"],"No operation occurs before narrowing, and void/never are not confused."),
    "ts-1-3":tsDepthNote("Assertions alter the checker's belief, not the value; as const preserves literal types and adds compile-time readonly.","The compiler erases both assertions; runtime still holds the same string/object and can fail if an assertion was false.","Assertions can bridge proven external knowledge; literal preservation is useful for finite source-owned config, but neither validates runtime input.",["rawInput remains a string at runtime.","The asserted .length reads 14 UTF-16 code units.","as const keeps dark and 5 narrow in the checker only."],"False assertions cause runtime faults; as const is shallow; string.length counts UTF-16 code units.","Accept a preference as unknown, validate light/dark, and contrast the result with an as const source config.",["const theme = \"light\" as const;","function parseTheme(value: unknown): \"light\" | \"dark\" | undefined {","  return value === \"light\" || value === \"dark\" ? value : undefined;","}"],"Invalid external strings are rejected; the source-owned literal stays narrow; no runtime freeze is claimed."),
    "ts-2-2":tsDepthNote("A tuple is an array whose positions and length carry meaning in the type system; labels document positions but create no runtime fields.","Tuple values remain ordinary arrays; TypeScript checks position types, while JavaScript indexes numerically and arrays can mutate unless the typed view is readonly.","Tuples suit compact fixed returns; named objects are clearer for optional fields, durable APIs, and versioned data.",["geoPoint[0] is latitude and [1] is longitude.","httpStatus[0] is numeric while [1] is text.","Rest parameters collect extra arguments into an array."],"Swapping same-typed tuple positions can compile; indexed reads may be undefined; readonly is only enforced through that view.","Return a typed [ok, message] pair from a parser and test its invalid case.",["type ParseResult = [ok: boolean, message: string];","function parseCount(text: string): ParseResult {","  const n = Number(text);","  return Number.isInteger(n) && n >= 0 ? [true, String(n)] : [false, \"invalid\"];","}"],"Tuple order is consistent, empty/invalid behavior is explicit, and object-vs-tuple choice is justified."),
    "ts-3-1":tsDepthNote("An interface defines structural requirements; optional means a property may be absent, while readonly limits assignment through that type.","The checker compares object shapes and narrows optional values after a presence check; no interface or readonly guard is emitted.","Structural contracts ease adapter composition; runtime immutability needs more than a readonly annotation.",["DeveloperProfile requires id, username, email, and yearsExperience.","isPro can be absent and needs a fallback or check.","A readonly id assignment is rejected through this view."],"Fresh object excess-property checking differs from general structural assignment; optional undefined behavior depends on compiler flags; readonly is shallow.","Create a profile with optional nickname; display a fallback and test present/omitted values.",["interface Profile { id: string; nickname?: string }","function display(profile: Profile): string {","  return profile.nickname ?? profile.id;","}"],"Required fields are present, missing nickname is safe, and readonly is not described as deep freezing."),
    "ts-3-2":tsDepthNote("extends composes required structure; Record expresses a key/value mapping but not guaranteed runtime membership.","The checker verifies members and value types; an object lookup for an absent key can still be undefined.","Interface reuse supports stable entity fields; Map is often clearer for dynamic keys and explicit membership.",["Student includes Entity.id plus name and grade.","gradeBook values are checked as numbers.","A missing dictionary key has no runtime value."],"Record does not prove a key exists; arbitrary untrusted object keys need own-property checks; annotations do not validate data.","Add a safe missing-name fallback to a grade lookup and reject non-finite grades.",["const grades: Record<string, number> = { Ada: 98 };","function gradeFor(name: string): number | undefined {","  return Object.hasOwn(grades, name) ? grades[name] : undefined;","}"],"Known and missing keys are handled separately, and only valid grades enter the map."),
    "ts-4-1":tsDepthNote("A union represents alternatives; a guard refines the possible type set along one control-flow path.","typeof and instanceof run at runtime; the checker narrows inside each branch so only valid members are used.","Unions preserve distinctions that any erases; explicit guards make conversion and failures visible.",["formatOutput receives number or string.","The number guard permits toFixed.","The return exits; the remaining path handles the string."],"typeof null is object; structural objects need property checks; external data needs validation before treating it as a union.","Format Date|string using instanceof and a string branch; test both cases and invalid external data.",["function describe(value: Date | string): string {","  if (value instanceof Date) return value.toISOString();","  return value.trim();","}"],"Each union member has a matching guard, and no external value is accepted by assertion."),
    "ts-5-1":tsDepthNote("A generic preserves a type relationship between input and output; a constraint grants only named capabilities.","The compiler infers T, checks it extends HasId, then preserves extra fields in the returned T or undefined.","Generics reuse an algorithm without erasing precision; constraints prevent overpromising.",["Each input object satisfies HasId.","find compares id values in order.","The selected object retains its extra name field; no match is undefined."],"The constraint does not ensure unique IDs; find returns first match; missing results need to be modeled.","Write a generic firstById over readonly items and test a hit and miss.",["function firstById<T extends { id: number }>(items: readonly T[], id: number): T | undefined {","  return items.find(item => item.id === id);","}"],"T is preserved, input is not mutated, and absence is explicit."),
    "typescript-path-functions-api-design":tsDepthNote("Function types describe callable contracts; overloads describe public call forms while one implementation runs; predicates promise narrowing.","Arguments are checked against an overload at compile time; runtime invokes one implementation, and a predicate returns a boolean.","Defaults reduce call-site noise; overloads improve precision but add maintenance cost and must match implementation behavior.",["An omitted argument uses the default or optional policy.","The callback executes when invoked by the caller/library.","The predicate's runtime check determines whether narrowing is sound."],"Overload signatures can drift; optional is not equivalent to null; a false predicate makes later code unsound.","Build a callback search with optional fallback and a type predicate for non-empty text.",["function findLabel(items: readonly string[], test: (value: string) => boolean, fallback = \"none\"): string {","  return items.find(test) ?? fallback;","}"],"Found/missing paths are tested, callback signatures align, and predicate logic proves its claim."),
    "typescript-path-modules-tooling":tsDepthNote("A module boundary couples exported types, emitted code, package metadata, and the consumer's resolution mode.","tsc resolves imports and emits according to target/module settings; declarations describe types while exports metadata routes runtime imports.","A small stable package surface supports reuse; ESM/CommonJS mismatch is a real integration cost.",["The module exports a named function.","The consumer resolves it under tsconfig/package rules.","Declarations describe calls but do not validate runtime data."],"Type-only imports do not provide runtime values; exports maps hide unlisted paths; moduleResolution must match package mode.","Create an exported normalizer and import it from a clean packed consumer.",["export function normalizeRoom(room: string): string {","  return room.trim().toUpperCase();","}"],"Build JS/declarations to advertised paths and test supported imports from a consumer."),
    "typescript-complete-typescript-2":tsDepthNote("Array models ordered duplicates, Set models uniqueness, and Map models key lookup; their semantics shape behavior.","Set iteration deduplicates values; Map.get returns an associated value or undefined.","Selecting by dominant operation documents intent and can avoid repeated manual scans.",["attendee array preserves duplicate Mina.","Set retains two distinct names.","Map returns Mina's seat; a missing name has no entry."],"Set uses SameValueZero; object keys in Map use identity; Set/Map do not deep-copy objects.","Count unique product IDs and safely look up optional stock without changing the source list.",["const products = [\"pen\", \"book\", \"pen\"];","const unique = new Set(products);","const stock = new Map([[\"pen\", 4]]);","console.log(unique.size, stock.get(\"missing\") ?? 0);"],"Duplicates collapse, missing lookup has a fallback, and source order/data remain deliberate."),
    "typescript-complete-typescript-3":tsDepthNote("A test is an executable observation of a contract; static typing and runtime assertions answer different questions.","The runner calls the function with concrete values, evaluates the comparison, and records whether the result matches expectation.","Boundary tests catch inclusive/exclusive errors cheaply; behavior assertions should be deterministic.",["60 satisfies score >= 60.","59 fails it.","A failing assertion must stop the test run or return a failed status."],"console.assert may only log in some environments; one typical value misses boundaries; type correctness is not behavior proof.","Test 0, 59, 60, 100, 101 and define the out-of-range policy.",["function passing(score: number): boolean { return score >= 60 && score <= 100; }","if (passing(60) !== true) throw new Error(\"boundary\");","if (passing(59) !== false) throw new Error(\"below\");"],"Below/at/above bounds are asserted and a mismatch fails the test process."),
    "ts-4-2":tsDepthNote("A discriminated union encodes mutually exclusive states as tagged alternatives; the tag enables narrowing and exhaustive checks.","switch selects a branch by the tag; an unhandled new variant can be made a compile-time error with never.","Tagged states avoid contradictory booleans and make reducers, API responses, and failure paths auditable.",["status selects loading, ready, or failed.","Only ready exposes data and failed exposes error.","A never check catches any unhandled variant."],"Optional fields on one broad interface permit impossible states; default arms can hide new cases; wire tags still require runtime validation.","Model idle/authorized/captured/declined payment states and make the formatter exhaustive.",["type Result = { kind: \"ok\"; value: number } | { kind: \"error\"; message: string };","function label(result: Result): string {","  return result.kind === \"ok\" ? String(result.value) : result.message;","}"],"Every variant is handled, fields stay with their state, and adding a case exposes missing logic."),
    "ts-5-2":tsDepthNote("Utility types transform a static shape; they do not copy, validate, or freeze runtime objects.","Partial/Pick/Omit/Readonly are checker operations erased from JavaScript; object spread or assignment performs any runtime update.","Mapped utilities reduce repetitive declarations, but named domain types clarify changed meaning and validation.",["Partial permits omitted fields.","Pick selects allowed fields and Omit excludes others.","Readonly blocks assignment through that view only."],"Partial can blur absent vs undefined; Readonly is shallow; Omit can accidentally remove a public security-sensitive field.","Define a profile patch that allows only name changes and test omitted/supplied values.",["type Profile = { id: string; name: string; role: string };","type ProfilePatch = Partial<Pick<Profile, \"name\">>;","function rename(profile: Profile, patch: ProfilePatch): Profile { return { ...profile, ...patch }; }"],"Only intended fields are patchable, omitted values stay unchanged, and runtime validation is separate."),
    "typescript-path-runtime-validation":tsDepthNote("A type guard is executable evidence that narrows unknown values; annotations alone are promises to the checker.","Runtime checks establish object, key, type, and domain rules before returning a trusted value.","Validation at boundaries lets inner logic use reliable invariants without repeated coercion.",["Input starts unknown.","Null/object/property checks run before dereferencing.","Success constructs a value; failure returns an explicit result."],"Arrays and null are objects; key presence does not prove type; nested/range constraints need their own checks.","Parse settings with string host and positive integer port; test null, array, absent key, and wrong type.",["function isSettings(value: unknown): value is { host: string; port: number } {","  return typeof value === \"object\" && value !== null && !Array.isArray(value) &&","    \"host\" in value && typeof value.host === \"string\" && \"port\" in value &&","    typeof value.port === \"number\" && Number.isInteger(value.port) && value.port > 0;","}"],"Every field and range is checked, and malformed cases fail without an assertion."),
    "typescript-complete-typescript-4":tsDepthNote("Promise represents eventual completion; Promise.all joins independent promises and preserves input order.","Async calls start their work, then await resumes when both fulfill or throws if one rejects.","Parallel independent I/O reduces serial wait, but failure and cancellation policy must be deliberate.",["Both independent functions are called before await.","Both results are assigned only after fulfillment.","One rejection rejects the aggregate; sibling work is not automatically cancelled."],"Sequential independent awaits add latency; Promise.all does not bound concurrency; one rejection fails the aggregate.","Load profile and notifications together, map failure explicitly, and pass a cancellation signal where supported.",["async function loadPanel(): Promise<{ profile: string; alerts: string }> {","  const [profile, alerts] = await Promise.all([loadProfile(), loadAlerts()]);","  return { profile, alerts };","}"],"Only independent tasks run together, successful results are returned, and failure behavior is covered."),
    "typescript-complete-typescript-5":tsDepthNote("Boundary parsing converts unknown values into trusted domain data; types do not inspect received bytes.","The parser executes typeof, null, property, and range checks in sequence; only then does it return the narrowed value.","Central parsing avoids inconsistent coercion and keeps domain functions simple.",["Value starts unknown and may be primitive/null.","Object guard precedes property access.","Integer and nonnegative checks establish the age rule before return."],"NaN/Infinity are numbers; coercion accepts surprising strings; truthiness can incorrectly reject valid zero.","Parse a page number between 1 and 100 and return a clear failure for strings/fractions/out-of-range values.",["function parsePage(value: unknown): number | undefined {","  if (typeof value !== \"number\" || !Number.isInteger(value)) return;","  return value >= 1 && value <= 100 ? value : undefined;","}"],"Strings are not coerced, endpoints are tested, and invalid input is explicit."),
    "typescript-complete-typescript-6":tsDepthNote("Complexity predicts scaling; measurement observes one implementation, runtime, and input distribution.","Set is constructed before the membership timing; performance.now measures elapsed intervals but not machine-independent truth.","Measure before optimizing and preserve result semantics; setup and memory can outweigh faster lookup for a one-off query.",["Both strategies receive the same values/probes.","Each probe is checked using the selected operation.","Counts should match while timing varies by environment."],"Warm-up/noise mislead small benchmarks; Set consumes extra memory; setup can dominate small workloads.","Compare scan and indexed lookup at several repeated query sizes; record medians and memory cost.",["const values = [4, 8, 12];","const index = new Set(values);","console.log([4, 12].every(value => index.has(value)));"],"Equivalent work returns equal answers and timing claims are scoped to the measured runtime."),
    "typescript-complete-typescript-8":tsDepthNote("A package contract includes emitted JavaScript, declarations, module metadata, and explicit exports.","The compiler emits declarations; package resolution follows exports/module settings and runtime loads the selected JavaScript entry.","Testing a packed artifact catches missing outputs and module-resolution failures hidden by repo aliases.",["Build creates dist files.","Metadata points at runtime and type entry points.","A clean consumer resolves the installed package independently."],"An exports map can hide a file; ESM/CJS mismatch breaks consumers; declarations can claim an export missing at runtime.","Pack a library and import its documented API from a clean consumer project.",["export function slugify(value: string): string {","  return value.trim().toLowerCase().replace(/\\s+/g, \"-\");","}"],"Advertised JS/declaration paths exist and an installed consumer uses only supported exports."),
    "typescript-path-testing-design":tsDepthNote("A public type is a static contract; tests exercise runtime behavior and documented failures.","The checker rejects invalid calls before test execution; runtime assertions then exercise concrete inputs and errors.","Separate compile-time checks from runtime tests and mock only meaningful external seams.",["A valid call satisfies the signature.","The function returns a value or documented failure.","Tests check observable behavior rather than private helpers."],"Compile success does not prove runtime behavior; broad mocks test little integration; async failures need awaited assertions.","Add success, boundary, and error tests for a parser, plus a compile-time invalid-call example.",["function divide(a: number, b: number): number | undefined { return b === 0 ? undefined : a / b; }"],"Static and runtime evidence are separate, and zero/error behavior is asserted."),
    "typescript-path-typed-taskboard-capstone":tsDepthNote("The board owns task state behind methods; Result makes expected failures visible alternatives.","Methods check invariants before insertion/update, copy successful changes, and return tagged success/error results.","A small domain core is testable without UI/storage; immutable updates reduce alias surprises.",["add rejects blank/duplicate inputs before insertion.","complete returns not-found when absent.","success replaces task state and openTasks filters unfinished values."],"Number IDs can be NaN; copies are shallow; persistence failures must not be reported as success.","Add rename plus state snapshots; test duplicate, blank, missing, and successful transitions.",["type Line = { sku: string; quantity: number };","function lineTotal(line: Line, cents: number): number {","  if (!Number.isInteger(line.quantity) || line.quantity < 0 || cents < 0) throw new RangeError(\"invalid\");","  return line.quantity * cents;","}"],"No invalid state is stored, each failure is explicit, and current state is asserted after each operation."),
    "typescript-complete-typescript-7":tsDepthNote("A public API promises stable names, input rules, result types, and failure behavior; implementation details remain replaceable.","Consumers compile against declarations, but JavaScript callers can violate annotations unless runtime validation protects the boundary.","A narrow documented contract eases semver and lets failures be represented consistently.",["Caller imports only exported symbols.","Runtime parsing validates input before creating result.","The discriminator narrows success/error properties."],"Types do not validate input; thrown and returned failures need consistent docs; excess exports create breaking commitments.","Define a parseEmail Result and test malformed values from an external consumer.",["type ParseResult<T> = { ok: true; value: T } | { ok: false; error: string };","function parseCount(text: string): ParseResult<number> {","  const value = Number(text);","  return Number.isInteger(value) && value >= 0 ? { ok: true, value } : { ok: false, error: \"invalid\" };","}"],"The public surface is small, invalid data is rejected, and both Result variants are tested."),
    "typescript-mastery-lab-typed-event-map":tsDepthNote("A keyed handler map preserves the relationship between each event name and its payload type.","The checker validates callback payloads; runtime dispatch still needs a known key and validated external event object.","Mapped event contracts prevent mismatched handlers while keeping plugin boundaries explicit.",["Event name selects a callback signature.","A matching payload reaches the handler.","Unknown runtime names require reject/ignore behavior."],"Mapped types can obscure runtime logic; widened generic dispatch may lose key/payload correlation; typed input is not validated JSON.","Add user.deleted with its own payload and reject unknown event names at runtime.",["type Events = { opened: { id: string }; closed: { id: string; reason: string } };","type HandlerMap = { [K in keyof Events]: (event: Events[K]) => void };","const handlers: HandlerMap = { opened: e => console.log(e.id), closed: e => console.log(e.reason) };"],"Each key keeps its payload, negative mismatches fail statically, and unknown runtime events are rejected."),
    "typescript-master-type-level-route-contracts":tsDepthNote("Conditional and template literal types derive relationships at compile time; they do not parse actual URLs.","infer captures literal substrings during type evaluation; runtime still needs a path parser and validation.","Type-level contracts catch caller mistakes but should not replace runtime route checks.",["Literal path reaches the conditional type.","The matching branch extracts a segment.","The result type exposes a literal property to the checker."],"Broad string inputs lose literal detail; type-level grammar can diverge from the router; complex recursion increases checking cost.","Derive a compile-time retry-count subset and pair it with runtime validation of a query parameter.",["type RetryCount = Exclude<0 | 1 | 2, 0>;","const retries: RetryCount = 2;","console.log(retries);"],"The compile-time result is precise and runtime input is checked separately."),
    "typescript-master-satisfies-plugin-registry":tsDepthNote("satisfies checks compatibility while retaining inferred keys and literal information for the expression.","The compiler verifies each run contract; at runtime the registry is an ordinary object and plugin input remains unknown.","It provides checking without widening away useful keys; prefer a small registry over opaque type machinery.",["Properties infer as exact names.","satisfies checks run signatures.","keyof typeof yields the supported-name union."],"satisfies adds no runtime guard; async callbacks can reject; plugin dependencies require trust and behavior tests.","Add an image plugin, derive its key union, and reject malformed input in the plugin itself.",["type Plugin = { run(input: unknown): Promise<unknown> };","const plugins = { text: { run: async (input: unknown) => String(input) } } satisfies Record<string, Plugin>;","type PluginName = keyof typeof plugins;"],"Registry satisfies the contract, key union stays exact, and malformed inputs are tested at runtime."),
    "typescript-master-portfolio-workflow-engine":tsDepthNote("A workflow is a state machine: events transition tagged states; plugins extend behavior through explicit contracts.","The service validates event/state pairs at runtime; static narrowing handles known variants, and async steps may resolve or reject later.","Explicit transitions expose retries, failure, and testing; cancellation and idempotency protect side effects.",["Parse external event before accepting its union type.","Current state plus event determines whether transition is valid.","Async work returns or fails, then persistence/telemetry occurs at a boundary."],"Types do not validate JSON; retrying non-idempotent effects can duplicate work; abort cannot undo committed effects.","Add idempotency keys and test success, malformed input, duplicate delivery, and cancellation.",["type Event = { type: \"start\"; id: string } | { type: \"fail\"; id: string; message: string };","type State = { status: \"idle\" } | { status: \"failed\"; id: string; message: string };","function transition(event: Event): State { return event.type === \"fail\" ? { status: \"failed\", id: event.id, message: event.message } : { status: \"idle\" }; }"],"Only valid transitions occur, retries are idempotent, and external input is parsed."),
    "typescript-debugging-practice-lab":tsDepthNote("Debugging gathers evidence: reproduce, trace state, isolate the first wrong transition, then lock the repair with regression tests.","The loop stops at length - 1 and misses the final index; one-element and empty inputs expose the condition defect quickly.","A minimal failing input and invariant narrow cause faster than rewriting from intuition.",["Empty input leaves total zero.","For one item, index < length - 1 is false immediately.","Longer arrays omit the last score while earlier scores use the cutoff."],"A different loop still needs boundaries; input mutation can obscure state; stack traces should be read from failure site through callers.","Reduce to [60] with cutoff 60; state the loop invariant, repair, and test empty/single/final-match cases.",["function lastValue(values: readonly number[]): number | undefined {","  return values.length === 0 ? undefined : values[values.length - 1];","}"],"The final element is included, boundary is inclusive, and the regression suite passes."),
    "typescript-testing-practice-lab":tsDepthNote("A regression test records the boundary policy; red-green-refactor uses a failing observation to guide one small repair.","score > 60 excludes exactly 60; assertions invoke the function and compare concrete outputs.","Boundary suites protect the contract and make later refactoring safer.",["60 fails the strict comparison.","Changing to >= makes 60 pass while 59 stays false.","Upper bound 100 is a distinct rule and needs its own tests."],"Changing the lower bound can allow 101; weak assertions may not fail CI; shared mutable fixtures leak between tests.","Add below/at/above and invalid-score cases, observe red, then repair and rerun.",["function passes(score: number): boolean { return score >= 60 && score <= 100; }","for (const [score, expected] of [[59, false], [60, true], [100, true], [101, false]] as const) {","  if (passes(score) !== expected) throw new Error(\"boundary mismatch\");","}"],"Exact boundary and max are tested, and any mismatch exits as failure."),
    "typescript-refactoring-practice-lab":tsDepthNote("Refactoring changes structure while preserving observed behavior; extraction should centralize the rule.","Before/after implementations calculate the same results; a shared helper keeps both public operations aligned.","Named constants and predicates reduce rule drift; choose collection helpers for clarity, not fashion.",["PASS_MARK captures the threshold.","isPassing applies the inclusive rule.","count and has reuse it; input remains unchanged."],"Refactoring without baseline checks can change behavior; callbacks can hide early exit; mutable policy constants can drift.","Extract threshold and predicate from two repeated functions; preserve empty and exact-boundary behavior.",["const LIMIT = 10;","function belowLimit(value: number): boolean { return value < LIMIT; }","console.log([4, 10, 12].filter(belowLimit).length);"],"One rule source is reused and outputs match before/after on normal and boundary inputs."),
    "typescript-algorithm-practice-lab":tsDepthNote("A Set remembers prior values; encounter-order scanning makes the answer the earliest value whose second occurrence arrives first.","Each value checks membership before insertion; duplicates return immediately, otherwise the value is recorded.","Expected linear traversal trades O(n) memory for fewer comparisons than nested loops.",["First value enters seen.","A repeated value is detected before another insertion.","No duplicate returns the sentinel after one pass."],"Sorting can change encounter-order meaning; Set uses SameValueZero; sentinel -1 is safe only for nonnegative IDs.","Return the first repeated word case-insensitively while preserving original spelling.",["function firstRepeat(words: readonly string[]): string | undefined {","  const seen = new Set<string>();","  for (const word of words) { const key = word.toLowerCase(); if (seen.has(key)) return word; seen.add(key); }","  return undefined;","}"],"Preserve encounter order, check before add, and test unique/empty inputs."),
    "typescript-graph-practice-lab":tsDepthNote("BFS explores unweighted graph layers; first discovery yields minimum edge count when all edges cost the same.","A FIFO queue removes in discovery order; distance doubles as visited state and prevents cycles.","Adjacency-list BFS is O(V+E); weighted costs require another algorithm such as Dijkstra.",["Start distance is zero.","New neighbors get current distance plus one and are enqueued once.","Target's first dequeue has minimal distance; exhausted queue means unreachable."],"DFS does not guarantee shortest path; start=target has zero distance; invalid vertex indexes need input validation.","Return a path using parent links and test cycles, unreachable, and start-equals-target.",["function bfsDistance(graph: readonly number[][], start: number, target: number): number {","  const distance = Array<number>(graph.length).fill(-1); const queue = [start]; let head = 0; distance[start] = 0;","  while (head < queue.length) { const node = queue[head++]; if (node === target) return distance[node];","    for (const next of graph[node]) if (distance[next] === -1) { distance[next] = distance[node] + 1; queue.push(next); }","  } return -1;","}"],"Use FIFO and mark at enqueue, cycles terminate, and unreachable behavior is explicit."),
    "typescript-dynamic-programming-practice-lab":tsDepthNote("dp[amount] stores the fewest coins to make exactly that amount; each transition reads a smaller solved state.","dp[0]=0; transitions minimize dp[amount-coin]+1; infinity remains unreachable and maps to -1 at the output boundary.","Tabulation avoids repeated recursion with O(target) storage; a predecessor table is needed to reconstruct actual choices.",["Only amount zero begins reachable.","Each coin transition uses a smaller amount.","Unreachable target remains infinity and returns -1."],"Zero/negative coins break progress; infinity+1 stays infinity; huge targets allocate too much memory; values alone cannot reconstruct chosen coins.","Return the selected coins, reject nonpositive denominations, and test target zero/unreachable inputs.",["function minCoins(coins: readonly number[], target: number): number {","  if (!Number.isInteger(target) || target < 0 || coins.some(c => !Number.isInteger(c) || c <= 0)) throw new RangeError(\"invalid input\");","  const dp = Array<number>(target + 1).fill(Number.POSITIVE_INFINITY); dp[0] = 0;","  for (let amount = 1; amount <= target; amount++) for (const coin of coins) if (coin <= amount) dp[amount] = Math.min(dp[amount], dp[amount - coin] + 1);","  return Number.isFinite(dp[target]) ? dp[target] : -1;","}"],"Zero target returns zero/empty path, invalid coins are rejected, and reconstruction sums to target."),
    "blueprint-typescript-i-01":tsDepthNote("Types are checked before emit and erased; a parser must turn untrusted runtime values into domain values.","The parser narrows unknown with object/key checks, then integer and boolean checks before returning Account.","Static checking catches internal mismatch; executable validation protects JSON/file/API boundaries.",["JSON.parse creates ordinary runtime data.","The parser rejects wrong outer shape before reading properties.","Validated values are copied into Account."],"JSON.parse returns any, assertions do not validate, and number includes non-finite values.","Add null, array, string id, zero id, and missing-field fixtures and preserve each rejection as a test.",["type Ticket = { code: string; seats: number };","function parseTicket(value: unknown): Ticket | undefined {","  if (typeof value !== \"object\" || value === null || !(\"code\" in value) || !(\"seats\" in value)) return;","  if (typeof value.code !== \"string\" || typeof value.seats !== \"number\" || !Number.isInteger(value.seats) || value.seats < 0) return;","  return { code: value.code, seats: value.seats };","}"],"No direct assertion is used, all domain constraints are checked, and malformed fixtures fail."),
    "blueprint-typescript-i-02":tsDepthNote("Versioned payloads are transport variants; normalization converts them into one stable domain contract.","A version discriminant selects a runtime path; each path validates its own shape before returning normalized data.","Versioning allows staged upgrades, while explicit rejection prevents silent corruption.",["The parser verifies an object and version field.","v1/v2 fields are checked independently.","Both successes produce the same internal shape."],"Static unions do not parse JSON; version meanings must stay stable; unknown fields need a deliberate policy.","Add a v3 payload and regression tests proving old supported forms still normalize.",["type Device = { label: string; online: boolean };","function normalizeDevice(value: unknown): Device | undefined {","  if (typeof value !== \"object\" || value === null || !(\"v\" in value)) return;","  if (value.v === 1 && \"name\" in value && typeof value.name === \"string\") return { label: value.name, online: true };","  if (value.v === 2 && \"label\" in value && \"online\" in value && typeof value.label === \"string\" && typeof value.online === \"boolean\") return { label: value.label, online: value.online };","  return;","}"],"Each version is validated, both normalize identically, and unknown versions fail."),
    "blueprint-typescript-a-01":tsDepthNote("Unicode strings have code-unit/code-point/grapheme layers; instants and civil times are distinct representations.","NFC normalizes text, Unicode regex matches categories, Segmenter groups graphemes, and DateTimeFormat applies zone rules for display.","Correct boundaries prevent broken search/counting and scheduling errors across languages and DST.",["Decomposed accent is normalized.","The emoji sequence is one grapheme though multiple code units.","The Z timestamp is an instant formatted in the named zone."],"NFC is not transliteration; locale output varies; local time without offset is ambiguous near DST.","Count graphemes and format two UTC instants in a business zone; test both sides of transition.",["const segmenter = new Intl.Segmenter(\"en\", { granularity: \"grapheme\" });","console.log(Array.from(segmenter.segment(\"Ã°Å¸â€˜Â©Ã°Å¸ÂÂ½Ã¢â‚¬ÂÃ°Å¸â€™Â»\")).length); // 1","console.log(new Date(\"2026-03-08T07:30:00Z\").toISOString());"],"Do not use length for graphemes, keep zone explicit, and test DST boundaries."),
    "blueprint-typescript-a-02":tsDepthNote("AbortSignal is cooperative cancellation; backpressure separately limits work creation.","fetch observes the signal; abort rejects a pending promise and an AbortError branch can preserve unrelated errors.","Cancellation prevents stale work, while concurrency limits protect memory and downstream capacity.",["The controller's signal flows into fetch.","abort requests stop and rejection is asynchronous.","Only AbortError maps to cancelled; other failures propagate."],"Abort cannot undo remote commits; Promise.all is not a concurrency limit; completion can race with cancellation.","Add latest-request-wins behavior and a bounded queue; test stale results and network failure.",["async function readText(url: string, signal: AbortSignal): Promise<string> {","  const response = await fetch(url, { signal });","  if (!response.ok) throw new Error(\"HTTP \" + response.status);","  return response.text();","}"],"Signal reaches the API, unrelated errors stay visible, and queue size is bounded."),
    "blueprint-typescript-a-03":tsDepthNote("Authentication establishes a principal, authorization applies policy to an action/resource, and config provides deployment inputs.","Environment values are missing or strings; validate at startup, then check owner/scope for protected operations.","Fail-fast config, least privilege, and dependency provenance reduce insecure defaults and supply-chain surprises.",["Environment lookup may be missing.","Weak secret fails before service startup.","Authorization requires ownership plus capability."],"An Actor annotation does not prove authentication; secrets in logs/bundles leak; scope alone may omit tenant isolation.","Add tenant ownership and tests for same-tenant allow/cross-tenant deny; document lockfile review.",["type User = { id: string; tenant: string; scopes: readonly string[] };","function mayExport(user: User, owner: User): boolean {","  return user.tenant === owner.tenant && user.id === owner.id && user.scopes.includes(\"export\");","}"],"Identity/tenant/scope are checked, weak config fails, and no secret is logged."),
    "blueprint-typescript-a-04":tsDepthNote("Complexity predicts growth; measurement observes an implementation, runtime, and input distribution; workers add boundary costs.","Both strategies answer identical probes; performance.now records elapsed time but not machine-independent truth.","Use evidence before workers/restructuring and include memory, startup, bundle, and check-time tradeoffs.",["Same inputs/probes reach both algorithms.","Each probe tests membership.","Counts should match; repeated timing varies by environment."],"Microbenchmarks are noisy; Set setup/memory cost matters; worker transfer may exceed compute time.","Benchmark realistic work with and without a worker, including clone cost and production bundle/typecheck output.",["const data = Array.from({ length: 20_000 }, (_, i) => i);","const index = new Set(data);","console.log([1, 9_999, 20_000].filter(value => index.has(value)).length);"],"Output is equivalent, measurements repeat at several sizes, and worker/setup costs are included."),
    "blueprint-typescript-p-01":tsDepthNote("A port names a capability; a service depends on it while adapters own storage and transport details.","Injected repositories/clocks are runtime objects; service validates, awaits persistence, and returns a tagged result.","The seam enables deterministic unit tests and adapter swaps, while real DB semantics still need integration tests.",["Blank title exits before storage.","Missing record returns not-found.","Valid rename copies, saves, and returns the task."],"Interfaces erase at runtime; fakes do not prove transaction correctness; async save failure must not become success.","Implement a database adapter transaction and test it separately from service validation.",["interface AuditStore { append(event: string): Promise<void> }","async function recordLogin(store: AuditStore, id: string): Promise<void> { await store.append(\"login:\" + id); }"],"Invalid requests do not save, expected errors are explicit, and adapter integration is tested."),
    "blueprint-typescript-p-02":tsDepthNote("A release is an artifact interacting with config, data, traffic, and operators; observability records evidence while rollback restores known-good code.","Structured serialization preserves fields for indexing; readiness and schema compatibility determine whether traffic or rollback is safe.","A rehearsed rollback reduces recovery time; safe logs support diagnosis without leaking secrets.",["The event contains correlation/duration fields only.","JSON creates an indexable record.","The previous artifact is safe only if schema/config remain compatible."],"Logs can leak credentials; migrations may be irreversible; liveness alone does not prove readiness.","Write and rehearse a release runbook with artifact digest, migration phase, alert threshold, and rollback steps.",["type Event = { event: \"invoice.sent\"; requestId: string; invoiceId: string };","const event: Event = { event: \"invoice.sent\", requestId: \"r-4\", invoiceId: \"i-8\" };","console.log(JSON.stringify(event));"],"Events are correlated and scrubbed, readiness is explicit, and rollback is rehearsed.")
  };
  Object.assign(typescriptDepthNotes, {
    "typescript-checkpoint-beginner":tsDepthNote(
      "An if condition evaluates to a boolean at runtime; `>=` includes the boundary. The function's `boolean` annotation is checked before emit, but it does not constrain the runtime value if untyped JavaScript calls the function.",
      "Each call binds its argument to `score`, evaluates `score >= 60`, and takes exactly one return path. Once a return runs, that invocation ends; the next call starts with its own parameter binding.",
      "An explicit threshold makes policy reviewable and avoids an off-by-one defect. Separate the predicate from printing so it can be reused in UI, API, and tests; add range validation when scores come from untrusted input.",
      ["Call with 59: parameter is 59; 59 >= 60 is false; return false.", "Call with 60: parameter is 60; 60 >= 60 is true; return true.", "Call with 100: the comparison is true; if the domain is 0–100, a separate upper-bound check is still needed."],
      "The predicate accepts 101 because it checks only the lower bound; `number` includes fractions, NaN, and infinities at runtime; replacing `>=` with `>` silently fails the exact boundary.",
      "Trace 59, 60, and 61 without running the code. Then write tests for the boundary and decide whether negative, fractional, and above-100 values are rejected or classified.",
      ["function isAvailable(quantity: number): boolean {", "  return Number.isInteger(quantity) && quantity > 0;", "}", "console.log(isAvailable(1), isAvailable(0));"],
      "The threshold is inclusive, below/at/above cases are tested, and the domain policy for malformed scores is explicit.",
      "function isPassing(score: number): boolean {\n  return score >= 60 && score <= 100;\n}\nconsole.log(isPassing(59), isPassing(60), isPassing(100), isPassing(101));",
      ["The transfer returns true for a positive integer quantity and false for zero.", "Fractional, negative, NaN, and infinite quantities do not pass the availability check.", "The learner tests one value below and at the positive boundary.", "The predicate returns a boolean without printing or mutating caller data."]
    ),
    "typescript-checkpoint-intermediate":tsDepthNote(
      "`unknown` keeps external data opaque until runtime checks prove each required property. A version field acts as a discriminant: it selects a parsing branch, and successful parsing constructs one stable internal `Account` representation.",
      "The JavaScript engine performs object, key, and primitive checks in sequence. TypeScript control-flow analysis narrows the checked value for each branch, then the parser returns an object or `undefined`; annotations and interfaces are erased and perform no validation themselves.",
      "A normalizer lets the rest of an application depend on one domain shape while supporting multiple wire versions. This costs explicit branch maintenance, but makes compatibility and unsupported-version behavior visible.",
      ["Input begins as unknown, so a direct property read is not allowed by the checker.", "The parser rejects null, arrays, primitives, and objects with no own `version` field.", "Version 1 validates `name` and `active`, then maps them to `displayName` and `active`.", "Version 2 validates nested `profile.displayName` and a finite status union; `disabled` becomes `false`.", "Malformed and unsupported values return undefined without being cast to Account."],
      "The lesson's `in` operator includes inherited properties, so a general JavaScript object can satisfy a check through its prototype; nested getters can throw; merely checking that `version` is 1 or 2 does not validate all fields; JSON text must also be parsed inside a try/catch before this parser runs.",
      "Extend the normalizer with a third version only after writing its exact input shape and output mapping. Test valid v1/v2, missing keys, wrong primitives, null, arrays, unsupported versions, and inherited-key objects.",
      ["type Notice = { title: string; read: boolean };", "type NoticeRecord = Record<string, unknown>;", "function isNoticeRecord(value: unknown): value is NoticeRecord {", "  return typeof value === \"object\" && value !== null && !Array.isArray(value);", "}", "function parseNotice(value: unknown): Notice | undefined {", "  if (!isNoticeRecord(value) || !Object.hasOwn(value, \"version\") || value.version !== 1) return;", "  if (!Object.hasOwn(value, \"title\") || typeof value.title !== \"string\") return;", "  if (!Object.hasOwn(value, \"read\") || typeof value.read !== \"boolean\") return;", "  return { title: value.title, read: value.read };", "}"],
      "Both supported wire shapes normalize to the same Account fields, while every malformed or unsupported input produces undefined.",
      "type Account = { displayName: string; active: boolean };\ntype UnknownRecord = Record<string, unknown>;\nfunction isRecord(value: unknown): value is UnknownRecord {\n  return typeof value === \"object\" && value !== null && !Array.isArray(value);\n}\nfunction parseAccount(value: unknown): Account | undefined {\n  if (!isRecord(value) || !Object.hasOwn(value, \"version\")) return;\n  if (value.version === 1 && Object.hasOwn(value, \"name\") && Object.hasOwn(value, \"active\") && typeof value.name === \"string\" && typeof value.active === \"boolean\") {\n    return { displayName: value.name, active: value.active };\n  }\n  if (value.version === 2 && isRecord(value.profile) && Object.hasOwn(value.profile, \"displayName\") && typeof value.profile.displayName === \"string\" && (value.status === \"active\" || value.status === \"disabled\")) {\n    return { displayName: value.profile.displayName, active: value.status === \"active\" };\n  }\n  return;\n}",
      ["Only a plain non-array object with its own version field equal to 1 is accepted.", "The own title field must be a string and the own read field must be a boolean.", "Valid notices are normalized to `{ title, read }`; missing, inherited, or malformed fields return undefined.", "The caller catches JSON parse errors separately and applies payload size limits before parsing."]
    ),
    "typescript-checkpoint-advanced":tsDepthNote(
      "A package manifest is JSON metadata, not TypeScript source. It connects a package consumer's import specifier to emitted JavaScript and declaration files; the compiler's module and resolution settings must agree with the package's ESM contract.",
      "When a consumer imports the package, Node resolves the `exports` map for runtime loading. TypeScript resolves the `types` condition (or top-level `types` fallback) for checking; `main` is a compatibility fallback for older tooling and does not replace `exports` in modern Node resolution.",
      "An explicit export map prevents accidental deep imports and makes the supported API stable. The trade-off is that every advertised path must exist after build and conditional export branches need consumer tests.",
      ["The source build emits `dist/index.js` and `dist/index.d.ts`.", "A TypeScript consumer imports the package name.", "TypeScript selects the declaration path and checks the call signature.", "Node selects the `import` runtime path and loads the JavaScript file.", "A missing output file or mismatched module format fails only when the consumer builds or runs."],
      "A `types` path that is not emitted gives consumers a false contract; `exports` can block a previously used deep import; declaring `type: module` changes how `.js` files are interpreted; package metadata cannot compensate for incompatible `tsconfig` module settings.",
      "Add one public subpath export to a small library. Build the package, inspect its output tree, then type-check and run a clean consumer that imports both the root and the subpath.",
      ["{", "  \"name\": \"@school/slug-tools\",", "  \"type\": \"module\",", "  \"main\": \"./dist/index.js\",", "  \"types\": \"./dist/index.d.ts\",", "  \"exports\": {", "    \".\": { \"types\": \"./dist/index.d.ts\", \"import\": \"./dist/index.js\" },", "    \"./slug\": { \"types\": \"./dist/slug.d.ts\", \"import\": \"./dist/slug.js\" }", "  }", "}"],
      "Both advertised entry points exist after build, declarations match the JavaScript exports, and a clean consumer succeeds under the documented ESM resolution mode.",
      "{\n  \"name\": \"@school/date-labels\",\n  \"type\": \"module\",\n  \"types\": \"./dist/index.d.ts\",\n  \"exports\": {\n    \".\": { \"types\": \"./dist/index.d.ts\", \"import\": \"./dist/index.js\" },\n    \"./format\": { \"types\": \"./dist/format.d.ts\", \"import\": \"./dist/format.js\" }\n  }\n}",
      ["The alternate package manifest parses as JSON and declares ESM intentionally.", "Each export path has both an emitted runtime file and matching declaration file.", "The consumer can import only declared paths; unsupported deep imports fail by design.", "The package build and a clean consuming project are both checked, not just the manifest text."]
    ),
    "typescript-checkpoint-expert":tsDepthNote(
      "A mapped type iterates a type's keys and preserves the key-to-payload relationship. For each event key K, the corresponding handler receives exactly `E[K]`; this is a compile-time mapping and emits no dispatcher or runtime validation.",
      "The checker expands the mapped members and contextually types each callback parameter. At runtime, `handlers` is a plain object of functions, and emitting an event requires a real key lookup and a payload that the producer has validated.",
      "Typed event maps catch mismatched callbacks at compile time and scale better than a broad `(event: any) => void` registry. They add generic syntax and do not validate network messages or dynamically loaded plugins.",
      ["`keyof AppEvents` is `saved | failed`.", "For `saved`, E[K] is `{ id: string }`; for `failed`, it is `{ message: string }`.", "The object literal supplies callbacks whose parameters are inferred from their property keys.", "The `failed` callback can read `message`; reading `id` there is a type error.", "At runtime, invocation still needs a checked event name and payload."],
      "Mapped types disappear from emitted JavaScript; an external event can lie about its tag/payload; optional handler entries may be absent; a broad string index signature can widen keys and weaken the exact mapping.",
      "Add a `renamed` event with old/new names, then verify that its callback receives that payload and that a mismatched callback is rejected. Separately validate an unknown JSON event before dispatch.",
      ["type NoticeEvents = {", "  delivered: { messageId: string; recipient: string };", "  bounced: { messageId: string; reason: string };", "};", "type NoticeHandlers<E> = { [K in keyof E]?: (event: E[K]) => void };", "const noticeHandlers: NoticeHandlers<NoticeEvents> = {", "  delivered: event => console.log(event.recipient),", "  bounced: event => console.error(event.reason),", "};"],
      "The type maps each key to its own payload, the example callbacks use only valid fields, and runtime input is validated independently.",
      "type AppEvents = { saved: { id: string }; failed: { message: string } };\ntype EventHandlers<E> = { [K in keyof E]?: (event: E[K]) => void };\nconst handlers: EventHandlers<AppEvents> = { saved: event => console.log(event.id), failed: event => console.error(event.message) };",
      ["`delivered` receives a messageId and recipient; `bounced` receives a messageId and reason.", "Changing either callback to read a field from the other payload is a compile-time error.", "An omitted optional handler is safe to treat as absent when dispatching.", "Unknown events are validated before dispatch; the mapped type is not treated as runtime validation."]
    ),
    "typescript-checkpoint-mastery":tsDepthNote(
      "The workflow union is a finite-state machine. A state discriminant limits which data exists; an event is accepted only when its kind and identifier satisfy the current-state invariant. `Result<T,E>` represents expected success/failure as data, while thrown exceptions and cancellation remain separate control paths.",
      "TypeScript narrows state and event inside each branch; JavaScript evaluates guards in order and returns a new state object or throws. `AbortSignal` is a cooperative request passed to APIs that observe it; it cannot roll back an already committed side effect.",
      "A reducer-like transition function is deterministic and easy to unit test. Keeping transition rules separate from asynchronous execution makes legal state changes auditable, but a production runner also needs retry/idempotency, persistence, timeout, and cancellation policies.",
      ["Idle + start(job-1) passes the first guard and returns running(job-1).", "Running(job-1) + complete(job-1, 42) matches both kind and id and returns done(job-1, 42).", "Running(job-1) + complete(job-2, 42) fails the id guard and is rejected.", "A fail event should produce a failed state only for the matching running id; invalid events must not mutate the original state."],
      "A declared event variant is not automatically handled; accepting a completion for a different id corrupts state; `result: unknown` needs validation before domain use; a typed `Step` signature does not enforce abort observation or prevent duplicate remote effects.",
      "Complete the transition table for start, complete, and fail. Then write tests for every legal transition, wrong-id events, repeated completion, cancellation observation, and invalid transition behavior.",
      ["type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };", "function transition(state: { status: \"idle\" } | { status: \"running\"; id: string }, event: { type: \"start\"; id: string } | { type: \"complete\"; id: string } ): Result<string, \"invalid-transition\"> {", "  if (state.status === \"idle\" && event.type === \"start\") return { ok: true, value: event.id };", "  if (state.status === \"running\" && event.type === \"complete\" && state.id === event.id) return { ok: true, value: state.id };", "  return { ok: false, error: \"invalid-transition\" };", "}"],
      "Only allowed transitions succeed, identifiers must match, and failure is represented consistently without silently accepting an invalid event.",
      "type PaymentEvent = { type: \"authorize\"; id: string; amount: number } | { type: \"capture\"; id: string } | { type: \"decline\"; id: string; reason: string };\ntype PaymentState = { status: \"new\" } | { status: \"authorizing\"; id: string; amount: number } | { status: \"captured\"; id: string; amount: number } | { status: \"declined\"; id: string; reason: string };\nfunction transitionPayment(state: PaymentState, event: PaymentEvent): PaymentState {\n  if (state.status === \"new\" && event.type === \"authorize\" && Number.isSafeInteger(event.amount) && event.amount > 0) return { status: \"authorizing\", id: event.id, amount: event.amount };\n  if (state.status === \"authorizing\" && event.type === \"capture\" && state.id === event.id) return { status: \"captured\", id: state.id, amount: state.amount };\n  if (state.status === \"authorizing\" && event.type === \"decline\" && state.id === event.id) return { status: \"declined\", id: state.id, reason: event.reason };\n  throw new Error(\"Invalid payment transition\");\n}",
      ["A positive safe-integer amount is required before a payment enters authorizing.", "Capture and decline events are accepted only for the matching payment id.", "Every other event/state combination throws and leaves the original state unchanged.", "Tests cover duplicate capture and provider failure; asynchronous cancellation is handled by the surrounding service."]
    ),
    "typescript-debugging-practice-review":tsDepthNote(
      "An array of length n has valid indices 0 through n-1. The condition `index < length - 1` excludes the final valid index; iteration with `for...of` avoids index-bound arithmetic when the index itself is unnecessary.",
      "The buggy loop checks its condition before each body. For three entries, index 0 and 1 run, then index 2 fails `2 < 2`; the last score is never read. The repaired loop requests each value from the iterator until it is done.",
      "Use a collection iterator for value-only traversal and indexed loops when position matters. A regression test for one-element and empty arrays prevents the same boundary defect from returning.",
      ["Input is [50, 60, 75], cutoff 60, total 0.", "The buggy bound visits 50 and 60, then exits before index 2; it returns 60.", "The repaired loop skips 50, adds 60 to get 60, adds 75 to get 135, then returns 135.", "For empty input, the loop body runs zero times and returns the identity total 0."],
      "An index read can still be undefined under stricter compiler settings; summing NaN or Infinity poisons the total; changing the cutoff to `>` breaks inclusive policy; mutation during iteration can alter which values are visited.",
      "Reproduce the failure with a one-element array and a last-element-only passing score. State the smallest failing input, fix the bound, then keep tests for empty, singleton, and final-element cases.",
      ["function sumCents(lines: readonly number[]): number {", "  let total = 0;", "  for (const cents of lines) {", "    if (!Number.isSafeInteger(cents) || cents < 0) throw new RangeError(\"invalid cents\");", "    total += cents;", "    if (!Number.isSafeInteger(total)) throw new RangeError(\"total exceeds safe integer range\");", "  }", "  return total;", "}"],
      "Every line, including the final line, contributes once; the empty list returns zero; invalid or overflowing integer totals fail explicitly.",
      "function sumPassing(scores: readonly number[], cutoff: number): number {\n  let total = 0;\n  for (const score of scores) {\n    if (score >= cutoff) total += score;\n  }\n  return total;\n}\nconsole.log(sumPassing([50, 60, 75], 60));",
      ["Every cents entry, including the final entry, contributes exactly once to the sum.", "Empty input returns 0; negative, fractional, and non-finite entries are rejected.", "A total outside Number's safe-integer range throws instead of silently losing exact cents.", "The input is readonly and is not mutated while it is traversed."]
    ),
    "typescript-testing-practice-review":tsDepthNote(
      "An assertion compares an observed value with a documented expectation; throwing makes a mismatch fail the test process instead of merely printing a warning. A test suite must actually call its test runner.",
      "Each `assertEqual` call evaluates the function, compares booleans with strict inequality, and throws on mismatch. `runTests()` invokes boundary examples in sequence; if one throws, later assertions do not execute and the harness reports failure.",
      "Boundary-value tests are compact probes for inclusive/exclusive rules. A tiny assertion helper is useful for learning, while production suites should use a framework with test isolation, reporting, and setup/teardown support.",
      ["At 60, `score >= 60 && score <= 100` is true.", "At 59, the lower comparison is false, so the result is false.", "At 95, both comparisons are true.", "At 101, the upper comparison is false.", "Calling `runTests()` executes all four assertions; if it is omitted, the declarations alone test nothing."],
      "A test can pass vacuously if the runner is never called; assertions that only log do not reliably fail CI; invalid types from JavaScript still reach the runtime function; a duplicated expected value can encode the same mistaken assumption as the implementation.",
      "Keep the 60 boundary test, add below/ordinary/above cases, execute the suite, and deliberately reintroduce `>` once to confirm the exact-boundary test fails.",
      ["function hasValidPageSize(size: number): boolean {", "  return Number.isInteger(size) && size >= 1 && size <= 100;", "}", "function assert(actual: boolean, expected: boolean, label: string): void {", "  if (actual !== expected) throw new Error(label);", "}", "assert(hasValidPageSize(1), true, \"minimum included\");", "assert(hasValidPageSize(0), false, \"below minimum rejected\");", "assert(hasValidPageSize(100), true, \"maximum included\");", "assert(hasValidPageSize(101), false, \"above maximum rejected\");"],
      "The exact minimum and maximum are included, adjacent invalid values are rejected, and a failed assertion exits through an error.",
      "function isPassing(score: number): boolean {\n  return score >= 60 && score <= 100;\n}\nfunction assertEqual(actual: boolean, expected: boolean, label: string): void {\n  if (actual !== expected) throw new Error(label + \": expected \" + expected + \", got \" + actual);\n}\nfunction runTests(): void {\n  assertEqual(isPassing(60), true, \"includes the exact pass mark\");\n  assertEqual(isPassing(59), false, \"rejects below the pass mark\");\n  assertEqual(isPassing(95), true, \"accepts ordinary passing score\");\n  assertEqual(isPassing(101), false, \"rejects above the range\");\n}\nrunTests();\nconsole.log(\"Student tests passed\");",
      ["Page sizes 1 and 100 are accepted, while 0 and 101 are rejected.", "A fractional size is rejected even though TypeScript's number type allows it.", "A failed assertion throws, so a wrong predicate cannot print a successful test result.", "Expected values are derived from the stated 1–100 rule rather than copied from the implementation."]
    ),
    "typescript-refactoring-practice-review":tsDepthNote(
      "A behavior-preserving refactor changes the program's structure while keeping its observable contract. Extracting one pure predicate centralizes the pass rule; `filter` materializes matching elements, while `some` stops as soon as it finds a match.",
      "The predicate executes once per visited element. `filter` visits the whole array and allocates a new array; `some` short-circuits on the first true result. Empty arrays produce count 0 and `false` respectively.",
      "A named predicate reduces duplicated policy and gives future changes one edit point. The cost is a new abstraction and, for `filter`, temporary allocation; keep the clearest approach for the data size and usage.",
      ["With [59, 60, 95], `isPassing` is false, true, true.", "`filter` returns [60, 95], whose length is 2.", "`some` stops at 60 and returns true without evaluating 95.", "For [], `filter` creates an empty array and `some` returns false."],
      "Changing the shared predicate changes both callers and must be covered by shared boundary tests; filter allocates O(k) extra space; some short-circuits and can skip side effects, so predicates should stay pure; using `>=` instead of `>` is part of the public behavior.",
      "Before refactoring, record outputs for empty, below-boundary, exact-boundary, and mixed inputs. Extract the predicate, run the same cases, and compare allocation/short-circuit needs for each caller.",
      ["const isPositive = (value: number): boolean => value > 0;", "function countPositive(values: readonly number[]): number {", "  return values.filter(isPositive).length;", "}", "function hasPositive(values: readonly number[]): boolean {", "  return values.some(isPositive);", "}"],
      "Both methods share one rule, return 0/false for empty input, and preserve all prior observed outputs.",
      "const PASS_MARK = 60;\nfunction isPassing(score: number): boolean {\n  return score >= PASS_MARK;\n}\nfunction countPassing(scores: readonly number[]): number {\n  return scores.filter(isPassing).length;\n}\nfunction hasPassingScore(scores: readonly number[]): boolean {\n  return scores.some(isPassing);\n}",
      ["`isPositive` is the one shared rule used by both summary functions.", "For [0, 1, 4], the count is 2 and the existence result is true.", "Empty input yields 0 and false, and the input array is unchanged.", "The learner explains that `filter` allocates a result array while `some` can stop early."]
    ),
    "typescript-algorithm-practice-review":tsDepthNote(
      "A Set stores the distinct values already seen. A single left-to-right pass returns when the current value is already present, so the selected duplicate is the value whose repeated encounter happens first, not necessarily the value with the earliest first occurrence.",
      "For each value, `has` checks membership before `add`; on the first hit, `return` stops the scan. Set membership is required to have average sublinear access by the ECMAScript specification, commonly near constant time in implementations, giving expected O(n) scan time and O(n) extra storage.",
      "The Set trades memory for faster lookup than rescanning the prefix on every element. A nested-loop implementation uses O(1) auxiliary space but O(n²) comparisons; choose based on input size and memory constraints.",
      ["Read 8: not in seen; add 8.", "Read 3: not in seen; add 3.", "Read 4: not in seen; add 4.", "Read 8: already present; return 8 immediately.", "The remaining 3 is never inspected; for an empty or no-duplicate array the function returns -1."],
      "The `-1` sentinel is ambiguous if -1 can itself be duplicated; Set uses SameValueZero (so NaN compares equal to NaN); object values are compared by identity; memory grows with the number of unique inputs.",
      "Write the Set solution and compare it with the nested-loop reference on generated small arrays. Test empty, all-unique, adjacent duplicate, and an input where a later-starting value repeats first; decide whether the API should return `number | undefined` instead of a sentinel.",
      ["function firstRepeatedWord(words: readonly string[]): string | undefined {", "  const seen = new Set<string>();", "  for (const word of words) {", "    if (seen.has(word)) return word;", "    seen.add(word);", "  }", "  return undefined;", "}"],
      "The scan is encounter-ordered, returns the earliest second occurrence, handles an empty list, and uses an unambiguous absence result.",
      "function firstDuplicate(values: readonly number[]): number {\n  const seen = new Set<number>();\n  for (const value of values) {\n    if (seen.has(value)) return value;\n    seen.add(value);\n  }\n  return -1;\n}\nconsole.log(firstDuplicate([1, 2, 3, 2, 1]));",
      ["For [\"oak\", \"elm\", \"pine\", \"elm\"], the function returns \"elm\" at its second encounter.", "An empty or all-unique input returns undefined, not a value that could be a valid word.", "The implementation scans once in encounter order and does not mutate the input.", "The learner distinguishes earliest repeated encounter from the value whose first occurrence was earliest."]
    ),
    "typescript-graph-practice-review":tsDepthNote(
      "An adjacency list stores outgoing neighbors for each vertex. Breadth-first search uses a FIFO queue so vertices are processed in nondecreasing edge distance; assigning distance when enqueuing doubles as the visited marker and prevents cycles/repeated queue entries.",
      "The start vertex receives distance 0. Each newly discovered neighbor receives parent distance + 1 and is enqueued once. With an unweighted graph, the first discovery is a shortest path; a head index avoids the repeated array shifting of `shift()`.",
      "An adjacency list uses O(V+E) space and BFS takes O(V+E) time for a reachable component. It is appropriate for sparse graphs; dense graphs may favor a matrix, while weighted shortest paths require another algorithm such as Dijkstra rather than plain BFS.",
      ["For edges 0→1, 0→2, 1→3, 2→3, initialize queue [0], distance[0]=0.", "Pop 0; set distance 1 and 2 to 1; queue becomes [0,1,2].", "Pop 1; discover 3 with distance 2; queue becomes [0,1,2,3].", "Pop 2; 3 is already visited, so do not enqueue it again.", "Pop 3 and return 2; if the target is never discovered, return -1."],
      "The original lesson assumes valid zero-based vertex indices and directed edges; bad endpoints can throw or corrupt indexing; BFS is not correct for weighted edges; large queues and adjacency structures can exhaust memory; -1 is an API sentinel that callers must preserve.",
      "Add validation for vertexCount, start, target, and every endpoint. Then test a direct route, a diamond, a cycle, start equal to target, and an unreachable target; explain why discovery-time marking is necessary.",
      ["function reachableCount(vertexCount: number, edges: readonly (readonly [number, number])[], start: number): number {", "  if (!Number.isSafeInteger(vertexCount) || vertexCount < 1 || vertexCount > 1_000_000) throw new RangeError(\"invalid vertex count or resource bound\");", "  const valid = (vertex: number) => Number.isSafeInteger(vertex) && vertex >= 0 && vertex < vertexCount;", "  if (!valid(start)) throw new RangeError(\"invalid start\");", "  const graph: number[][] = Array.from({ length: vertexCount }, () => []);", "  for (const [from, to] of edges) {", "    if (!valid(from) || !valid(to)) throw new RangeError(\"invalid edge\");", "    const adjacency = graph[from];", "    if (!adjacency) throw new RangeError(\"invalid edge\");", "    adjacency.push(to);", "  }", "  const seen = new Set<number>([start]);", "  const queue = [start];", "  for (let head = 0; head < queue.length; head += 1) {", "    const current = queue[head];", "    if (current === undefined) continue;", "    const neighbors = graph[current];", "    if (!neighbors) throw new RangeError(\"invalid vertex\");", "    for (const next of neighbors) {", "      if (seen.has(next)) continue;", "      seen.add(next);", "      queue.push(next);", "    }", "  }", "  return seen.size;", "}"],
      "Every reachable vertex is counted once, cycles terminate, directed edges are followed only forward, and invalid vertices are rejected before indexing.",
      "function shortestPathDistance(vertexCount: number, edges: readonly (readonly [number, number])[], start: number, target: number): number {\n  if (!Number.isInteger(vertexCount) || vertexCount < 0) throw new RangeError(\"invalid vertex count\");\n  const valid = (v: number) => Number.isInteger(v) && v >= 0 && v < vertexCount;\n  if (!valid(start) || !valid(target)) throw new RangeError(\"invalid endpoint\");\n  const graph: number[][] = Array.from({ length: vertexCount }, () => []);\n  for (const [from, to] of edges) {\n    if (!valid(from) || !valid(to)) throw new RangeError(\"invalid edge\");\n    graph[from].push(to);\n  }\n  const distance: number[] = Array(vertexCount).fill(-1);\n  const queue: number[] = [start];\n  let head = 0;\n  distance[start] = 0;\n  while (head < queue.length) {\n    const node = queue[head++];\n    if (node === target) return distance[node];\n    for (const neighbor of graph[node]) {\n      if (distance[neighbor] !== -1) continue;\n      distance[neighbor] = distance[node] + 1;\n      queue.push(neighbor);\n    }\n  }\n  return -1;\n}",
      ["The start and all directed edge endpoints are validated before they index the adjacency list.", "The start vertex is included in the count, and each reachable vertex is counted once despite cycles or multiple paths.", "The traversal follows outgoing edges only; reverse edges must be added explicitly for an undirected graph.", "An empty graph or invalid endpoint is rejected, and the learner describes this count as reachability rather than shortest-path distance."]
    ),
    "typescript-dynamic-programming-practice-review":tsDepthNote(
      "`dp[a]` means the minimum number of allowed coins whose values sum exactly to amount a. The recurrence tries each coin c≤a and uses `dp[a-c]+1`; the amount-order loop is valid because every dependency is smaller and already solved.",
      "The table starts with Infinity for unknown/unreachable amounts and base case dp[0]=0. Each transition compares a candidate count with the current minimum. Infinity remains Infinity when no predecessor is reachable, and the final check maps that state to -1.",
      "Bottom-up tabulation avoids recursion depth and recomputes each amount once, using O(target × coinCount) time and O(target) space. For unlimited coins, amount-ascending order permits reuse; bounded-use variants need different state/order. Reconstructing actual coins needs predecessor choices in addition to the value table.",
      ["For coins [1,3,4] and target 6, initialize dp[0]=0 and dp[1..6]=Infinity.", "At amount 1, coin 1 gives dp[1]=1; at amount 3, coin 3 gives 1 and coin 1 gives candidate 3, so dp[3]=1.", "At amount 5, coin 1 uses dp[4]=1 for 2 coins; coin 3 uses dp[2]=2 for 3; coin 4 uses dp[1]=1 for 2.", "At amount 6, coin 3 uses dp[3]=1 for 2 coins, the best result; return 2.", "For [2,4] and target 3, every candidate stays Infinity and the function returns -1; target 0 returns 0 before any transition."],
      "A negative or fractional target can create an invalid table length; zero/negative coin values can cause incorrect or nonterminating variants; a huge target can exhaust memory; -1 is a sentinel; Number arithmetic is exact only within the safe-integer range; this table returns the optimal count but not the chosen coin path.",
      "Write the recurrence before the loops. Validate target and denominations as nonnegative/positive safe integers, test target 0, unreachable cases, and an example where greedy fails, then add a predecessor array if the caller needs the chosen coins.",
      ["function waysToClimb(steps: number): bigint {", "  if (!Number.isSafeInteger(steps) || steps < 0 || steps > 1_000_000) throw new RangeError(\"step count is outside the supported resource bound\");", "  const ways: bigint[] = [1n];", "  for (let step = 1; step <= steps; step += 1) {", "    ways[step] = (ways[step - 1] ?? 0n) + (ways[step - 2] ?? 0n);", "  }", "  return ways[steps] ?? 0n;", "}"],
      "There is one way to climb zero steps, one way for one step, each later answer is the sum of the previous two, and bigint preserves exact counts.",
      "function minCoins(coins: readonly number[], target: number): number {\n  if (!Number.isSafeInteger(target) || target < 0 || target > 1_000_000) throw new RangeError(\"target must be an integer from 0 to 1000000\");\n  if (coins.some(coin => !Number.isSafeInteger(coin) || coin <= 0)) throw new RangeError(\"coins must be positive safe integers\");\n  const dp: number[] = Array(target + 1).fill(Number.POSITIVE_INFINITY);\n  dp[0] = 0;\n  for (let amount = 1; amount <= target; amount += 1) {\n    for (const coin of coins) {\n      if (coin <= amount) dp[amount] = Math.min(dp[amount], dp[amount - coin] + 1);\n    }\n  }\n  return Number.isFinite(dp[target]) ? dp[target] : -1;\n}",
      ["The transfer defines dp[0] as 1 and each state as the sum of its two predecessor states.", "The zero-step and one-step boundaries are correct, and a negative/fractional step count is rejected.", "BigInt is used consistently so a valid large count does not silently lose integer precision.", "The iteration is O(n) time and O(n) space; it enforces a resource bound or uses only two prior values for O(1) auxiliary space."]
    )
  });
  const typescriptCourse = CODECADEMY_COURSES.typescript;
  for (const [lessonId, note] of Object.entries(typescriptDepthNotes)) {
    const unitIndex = typescriptCourse.units.findIndex((unit) => unit.lessons.some((lesson) => lesson.id === lessonId));
    const unit = typescriptCourse.units[unitIndex];
    const lessonIndex = unit?.lessons.findIndex((lesson) => lesson.id === lessonId) ?? -1;
    const lesson = unit?.lessons[lessonIndex];
    if (!lesson) continue;
    const prior = unit.lessons.slice(0, lessonIndex).reverse().find((candidate) => !candidate.assessmentOnly);
    const taskHint = lesson.tasks?.find((task) => task.hint)?.hint;
    const rubric = note.rubric || [note.criterion, "Run at least one ordinary, boundary, and invalid case with explicit expected results.", "Explain which guarantee comes from TypeScript checking and which must happen at runtime."];
    const connection = "Prerequisite: " + (prior?.id || "typescript-path-first-code") + ". Capstone: typescript-master-portfolio-workflow-engine. Transfer focus: " + note.criterion;
    coreMechanicsReviews[lessonId] = makeCoreReview(
      "TypeScript", note.mentalModel, note.behavior, note.why, note.trace,
      note.workedCode || lesson.solutionCode || lesson.starterCode || note.alternateExample,
      [note.risk, "Type annotations and assertions are erased; runtime values from outside the program still need validation.", "Readonly/const do not deep-freeze objects that another alias can mutate."],
      note.practice, (taskHint ? "Existing lesson hint: " + taskHint + " " : "") + "Trace one input by hand before editing.",
      note.criterion + " All original lesson checks must also pass.",
      connection, note.alternateExample, rubric
    );
  }

  Object.assign(reviews, coreMechanicsReviews);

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
    return `<section class="lesson-depth-review"><h2>Deeper understanding Ã‚Â· ${escapeHtml(item.language)}</h2>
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

  const lessonTrackAliases = {ts:"typescript", py:"python", blueprint:"typescript"};
  Object.entries(reviews).forEach(([lessonId, item]) => {
    const prefix = lessonId.split("-")[0];
    const course = CODECADEMY_COURSES[lessonTrackAliases[prefix] || prefix];
    const lesson = course?.units.flatMap((unit) => unit.lessons).find((candidate) => candidate.id === lessonId);
    if (!lesson) return;
    if (!item.workedCode && lesson.solutionCode) item.workedCode = lesson.solutionCode;
    const transferReview = item.transferReview || firstBatchTransfers[lessonId];
    lesson.narrative = `${lesson.narrative || ""}${addSection(item)}`;
    lesson.depthReview = {
      status:"deep-reviewed",
      batch:item.batch || "beginner-foundations-2026-11",
      reviewedAt:item.batch ? "2026-11-19" : "2026-11-05",
      scope:reviewScope,
      ...(transferReview ? {transferReview} : {})
    };
    if (item.language === "TypeScript") {
      if (lesson.depthReview.transferReview) lesson.depthReview.transferReview.status = "pending";
      Object.assign(lesson.depthReview, {
        mentalModel:item.mentalModel,
        behavior:item.behavior,
        why:item.why,
        trace:item.trace,
        workedCode:item.workedCode,
        risks:item.risks,
        practice:item.practice,
        hint:item.hint,
        check:item.check,
        connection:item.connection,
        code:item.code
      });
    }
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
