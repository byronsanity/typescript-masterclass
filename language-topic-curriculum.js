/* Apply every cross-language Study Library lesson inside each language track. */
(() => {
  const topics = window.POLYGLOT_STUDY_LIBRARY_TOPICS;
  if (!Array.isArray(topics) || topics.length === 0) return;

  const languages = {
    typescript: { name: "TypeScript", extension: "ts", command: "ts-node main.ts", starter: `console.log("Scratch program ready.");\n` },
    python: { name: "Python 3", extension: "py", command: "python main.py", starter: `print("Scratch program ready.")\n` },
    sql: { name: "SQL", extension: "sql", command: "SQLite scratch query", starter: `SELECT 'Scratch query ready.' AS status;\n` },
    rust: { name: "Rust", extension: "rs", command: "cargo run", starter: `fn main() {\n    println!("Scratch program ready.");\n}\n` },
    go: { name: "Go", extension: "go", command: "go run main.go", starter: `package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Scratch program ready.")\n}\n` },
    javascript: { name: "JavaScript", extension: "js", command: "node main.js", starter: `console.log("Scratch program ready.");\n` },
    java: { name: "Java", extension: "java", command: "java Main.java", starter: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Scratch program ready.");\n    }\n}\n` },
    php: { name: "PHP", extension: "php", command: "php main.php", starter: `<?php\necho "Scratch program ready." . PHP_EOL;\n` },
    cpp: { name: "C++", extension: "cpp", command: "c++ main.cpp", starter: `#include <iostream>\n\nint main() {\n    std::cout << "Scratch program ready.\\n";\n}\n` },
    csharp: { name: "C#", extension: "cs", command: "dotnet run", starter: `using System;\n\npublic class Program {\n    public static void Main() {\n        Console.WriteLine("Scratch program ready.");\n    }\n}\n` }
  };
  Object.assign(languages, {
    ruby: { name: 'Ruby', extension: 'rb', command: 'ruby Main.rb', starter: 'puts "Scratch program ready."\n' },
    c: { name: 'C', extension: 'c', command: 'Run the C program', starter: '#include <stdio.h>\n\nint main(void) {\n    puts("Scratch program ready.");\n    return 0;\n}\n' }
  });
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[character]);
  const safeReference = (reference) => {
    if (!Array.isArray(reference) || reference.length < 2) return "";
    try {
      const url = new URL(reference[1]);
      return url.protocol === "https:" ? url.href : "";
    } catch (_error) {
      return "";
    }
  };
  const hash = (value) => {
    let result = 2166136261;
    for (const character of String(value)) {
      result ^= character.charCodeAt(0);
      result = Math.imul(result, 16777619);
    }
    return result >>> 0;
  };
  const makeChoices = (courseId, topic) => {
    const distractors = [...new Set(topics
      .filter((entry) => entry.id !== topic.id && entry.answer !== topic.answer)
      .map((entry) => entry.answer))]
      .slice(0, 3);
    const choices = [topic.answer, ...distractors];
    let state = hash(`${courseId}:${topic.id}`);
    for (let index = choices.length - 1; index > 0; index -= 1) {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      const swapIndex = state % (index + 1);
      [choices[index], choices[swapIndex]] = [choices[swapIndex], choices[index]];
    }
    return { choices, answer: choices.indexOf(topic.answer) };
  };
  const buildNarrative = (topic, language) => {
    const terms = (topic.terms || []).map(([term, definition]) =>
      `<li><strong>${escapeHtml(term)}:</strong> ${escapeHtml(definition)}</li>`).join("");
    const steps = (topic.steps || []).map((step) => `<li>${escapeHtml(step)}</li>`).join("");
    const references = (topic.references || []).map((reference) => {
      const href = safeReference(reference);
      return href ? `<li><a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(reference[0])}</a></li>` : "";
    }).join("");
    const referenceSection = references
      ? `<section><h4>Trusted references</h4><ul>${references}</ul></section>`
      : "";
    return `
      <p><strong>Learning goal:</strong> ${escapeHtml(topic.summary)}</p>
      <section><h4>Why this matters</h4><p>${escapeHtml(topic.why)}</p></section>
      <section><h4>Key vocabulary</h4><ul>${terms}</ul></section>
      <section><h4>Learn it step by step</h4><ol>${steps}</ol></section>
      <section><h4>${escapeHtml(topic.exampleLabel)}</h4><pre><code>${escapeHtml(topic.example)}</code></pre><p><strong>Trace:</strong> ${escapeHtml(topic.trace)}</p></section>
      <aside class="study-misconception"><strong>Watch for:</strong> ${escapeHtml(topic.watchFor)}</aside>
      <section><h4>Practice from memory</h4><p>${escapeHtml(topic.practice)}</p><details><summary>Show the self-check answer</summary><p><strong>${escapeHtml(topic.question)}</strong></p><p>${escapeHtml(topic.answer)}</p></details></section>
      <section><h4>Apply the idea in ${escapeHtml(language.name)}</h4><p>Translate the worked idea into this language's syntax. Name the inputs and expected result, then explain one edge case before you run the code.</p><h5>Stretch challenge</h5><p>${escapeHtml(topic.challenge)}</p><p>Plan your solution, write it in the scratchpad, run it if this language runtime is installed, and explain what you learned in your notebook.</p></section>
      ${referenceSection}`;
  };

  Object.entries(languages).forEach(([courseId, language]) => {
    const course = CODECADEMY_COURSES[courseId];
    if (!course) throw new Error(`Missing language course: ${courseId}`);

    topics.forEach((topic, topicIndex) => {
      const stage = String(topic.level || "Beginner").toLowerCase();
      const unit = course.units.find((entry) => entry.id === `${courseId}-${stage}`);
      if (!unit) throw new Error(`Missing ${topic.level} stage in ${courseId} for Study Library topic ${topic.id}`);

      const { choices, answer } = makeChoices(courseId, topic);
      const lessonId = `${courseId}-study-${topic.id}`;
      const checkpointIndex = unit.lessons.findIndex((lesson) => lesson.assessmentOnly);
      const lesson = {
        id: lessonId,
        title: topic.title,
        badge: `${topic.level.toUpperCase()} · STUDY TOPIC`,
        knowledgeTopic: true,
        learningTopics: [topic.summary],
        filename: `main.${language.extension}`,
        command: language.command,
        runnerMode: "native",
        sourceCheckOnly: false,
        behavioralTests: [],
        tasks: [],
        starterCode: language.starter,
        narrative: buildNarrative(topic, language),
        assessment: [{
          prompt: topic.question,
          choices,
          answer,
          explanation: topic.answer
        }],
        sourceTopicId: topic.id,
        sourceTopicOrder: topicIndex + 1
      };
      unit.lessons.splice(checkpointIndex < 0 ? unit.lessons.length : checkpointIndex, 0, lesson);
    });
  });
})();
