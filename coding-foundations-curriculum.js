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
      title: item.title,
      badge: "SUPPLEMENTAL · NO EXPERIENCE NEEDED",
      assessmentOnly: true,
      knowledgeTopic: true,
      foundationsTopic: true,
      learningTopics: [item.outcome],
      tasks: [],
      starterCode: "",
      narrative: "<p><strong>Learning goal:</strong> " + html(item.outcome) + "</p>" +
        "<section><h4>Understand the idea</h4><p>" + html(item.explanation) + "</p></section>" +
        "<section><h4>Worked example</h4><pre><code>" + html(item.example) + "</code></pre></section>" +
        "<section><h4>Try it yourself</h4><p>" + html(item.practice) + "</p><details><summary>Show the self-check answer</summary><p><strong>" + html(item.question) + "</strong></p><p>" + html(item.answer) + "</p></details>",
      assessment: [{ prompt: item.question, choices: item.choices, answer: item.choices.indexOf(item.answer), explanation: item.answer }]
    });
    });
    course.units.push({
      id: course.id + "-coding-foundations",
      title: "Supplemental: Coding Foundations — Start from Zero",
      supplemental: true,
      lessons: entries
    });
  });
})();
