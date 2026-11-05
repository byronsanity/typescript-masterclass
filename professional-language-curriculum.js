/*
 * Data-driven additions for markup, styling, shell, and programming languages.
 * Tracks are walkthrough-only until an actual local runtime is configured.
 * Future tracks can be added by calling window.POLYGLOT_REGISTER_LANGUAGE_TRACK.
 */
(() => {
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[c]);
  const S = (title, term, definition, example, annotation, trace, practice, pitfall, edge, aliases = "", distinction = "") =>
    ({title, term, definition, example, annotation, trace, practice, pitfall, edge, aliases, distinction});
  const data = [
    {
      id:"html", name:"HTML", kind:"Markup language", icon:"⌨", color:"#e34f26", ext:"html", docs:"https://html.spec.whatwg.org/dev/",
      setup:"HTML is a markup language that describes document structure and meaning; it is not a general-purpose programming language. Use a text editor and browser. Open an .html file locally; this course does not send it to a runner.",
      stages:[
        ["HTML foundations","Beginner",[
          S("Elements, tags, and attributes","element","An element marks content with a meaningful role. Tags are the markup tokens; attributes add information such as an image source or alternative text.","<p>Hello, learner!</p>\n<img src=\"badge.png\" alt=\"Course badge\">","The p element marks a paragraph; img is a void element and alt supplies a text alternative.","The browser parses the paragraph, creates a text node, then requests the image resource.","Create a welcome page with a heading, paragraph, and informative image.","Omitting alt leaves no reliable text alternative for an informative image.","For a decorative image use alt=\"\"; test a missing image.","tag","An element includes content and tags; a tag is only the markup token."),
          S("Document structure and metadata","doctype","The doctype selects modern standards mode. The html root contains head metadata and body content shown as the page.","<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Study notes</title></head>\n<body><h1>Study notes</h1></body>\n</html>","lang identifies the document language; title is browser metadata, while h1 is visible page content.","The parser reads the doctype, creates the root, reads metadata, then builds the body tree.","Create a valid page with language, encoding, title, and one main heading.","Putting visible content in head or omitting a useful title harms navigation.","Try accented text and verify its encoding.","document type declaration","doctype is a declaration, not an element or the visible page title."),
          S("Headings and lists","heading","Heading levels form a navigable outline; ordered and unordered lists communicate sequence or membership.","<h1>Field guide</h1>\n<h2>Pack a bag</h2>\n<ol><li>Check weather</li><li>Bring water</li></ol>","Heading levels describe section hierarchy, not a desired font size.","The browser exposes a page title, nested section, and an ordered list of two steps.","Write a guide with nested headings and a numbered procedure.","Skipping heading levels for appearance creates a confusing outline.","Add a new section and keep heading order meaningful.")
        ]],
        ["Semantic documents and forms","Intermediate",[
          S("Landmarks and semantic sections","landmark","Elements such as main, nav, header, footer, and article identify the purpose of page regions.","<header><a href=\"/\">Field Notes</a></header>\n<nav aria-label=\"Sections\"><a href=\"#map\">Map</a></nav>\n<main id=\"map\"><article><h1>Trail map</h1></article></main>","Use elements for meaning; name navigation when a page has multiple navigation regions.","Assistive technology can jump to the main region and find the labeled navigation; the fragment link resolves because main has id=\"map\".","Refactor generic containers into landmarks with clear headings.","Choosing article just for its visual styling misstates the content role.","Check the outline with more than one article."),
          S("Labels and native form controls","label","A label associates instructions with a form field; its for value must match that control's id.","<label for=\"email\">Email address</label>\n<input id=\"email\" name=\"email\" type=\"email\" required>","name is submitted data; type and required add browser-level validation and behavior.","Activating the label focuses its input; an empty required field fails native validation.","Create a contact form with labels and suitable input types.","A placeholder disappears and is not a persistent label.","Server-side validation is still required because browser checks can be bypassed.","field label","A label names a control; a placeholder is temporary example text."),
          S("Links and loaded resources","href","An anchor href navigates to a destination; link elements in head load resources such as stylesheets.","<link rel=\"stylesheet\" href=\"site.css\">\n<a href=\"/lessons\">Browse lessons</a>","link loads a related resource; a is an interactive navigation link.","The browser resolves each relative URL and requests the stylesheet or destination.","Add a stylesheet and links with clear destination text.","A button is not a substitute for a link when the action is navigation.","Test relative paths from a nested URL.")
        ]],
        ["Accessibility, safety, and delivery","Advanced",[
          S("Accessible names and state","accessible name","An accessible name identifies a control to assistive technology; clear button text is usually the simplest source.","<button aria-expanded=\"false\" aria-controls=\"details\">Show details</button>\n<section id=\"details\" hidden>More context</section>","The state and hidden content must change together when the control is activated.","Keyboard users focus and activate the button; assistive technology receives its expanded state.","Design and keyboard-test a disclosure control.","ARIA does not implement the interaction; update the state and content too.","Verify focus visibility and state after opening and closing."),
          S("Validate and safely display user data","contextual escaping","User-provided text must remain data when displayed; HTML parsing of untrusted values can create active elements.","<p id=\"status\">Saved locally</p>\n<!-- Display input as text, not parsed markup. -->","The static example uses safe markup; a browser UI should assign untrusted strings with textContent.","A string such as <img onerror=...> is displayed literally rather than parsed as an image.","List fields to validate on the server and render safely in the page.","Client validation is feedback, not a security boundary.","Try markup-looking text and verify it stays text.","encoding","Text-node encoding differs from URL, attribute, script, and CSS contexts."),
          S("Metadata and resource priorities","preload","Resource hints can prioritize an asset needed early; meaningful metadata and alternatives improve usability and discovery.","<link rel=\"preload\" href=\"hero.webp\" as=\"image\">\n<meta name=\"description\" content=\"A field guide for new hikers.\">","as tells the browser the resource type; description summarizes the page but does not guarantee search rank.","The browser schedules the image and reads page metadata for previews and tooling.","Audit a page for title, description, image alternatives, and unnecessary downloads.","Preloading many files can compete with critical resources.","Check a slow connection and a small-screen image.")
        ]],
        ["Capstone: accessible field guide","Professional",[
          S("Capstone: publish a neighborhood guide","semantic document","A production document combines sound structure, accessible forms, maintainable assets, privacy, and verified delivery.","<main><article><h1>Neighborhood field guide</h1>\n<section aria-labelledby=\"route\"><h2 id=\"route\">Choose a route</h2><a href=\"/river\">River walk</a></section></article></main>","main marks primary content; article is self-contained; the named section groups a topic.","Define pages and data, build the content structure, then inspect keyboard navigation and deployed paths.","Build a multi-page guide, accessible feedback form, content policy, test notes, and release checklist.","Do not collect or send private feedback without a clear purpose and secure handling.","Test long headings, missing images, invalid form data, deep links, and narrow screens.","Capstone","This integrated project combines semantic markup, accessibility, security, and delivery."),
          S("Audit quality, privacy, and access","content audit","An audit checks document structure, links, image alternatives, privacy, and actual browser and assistive behavior.","Keyboard -> headings -> links -> form errors -> privacy review","Treat each failed check as a reproducible issue with a page and state.","A reviewer tests navigation, forms, zoom, and text alternatives, then records the first broken step.","Write a release audit for semantics, keyboard use, images, forms, and personal data.","A page that looks right in one browser can fail zoom or keyboard use.","Check 200% zoom, a narrow viewport, and server rejection."),
          S("Deploy and verify static documents","smoke test","A smoke test checks that a published service and its key routes work after release.","validate links -> publish version -> check routes -> retain rollback","A direct route check catches broken paths that opening only the home page misses.","The operator follows published URLs, checks resources, and rolls back if a key route fails.","Document owner, build inputs, accessibility checks, rollback, and a follow-up date.","A successful upload does not prove each link and route works.","Test a direct deep link and restore the previous release.")
        ]]
      ]
    },
    {
      id:"css", name:"CSS", kind:"Styling language", icon:"🎨", color:"#264de4", ext:"css", docs:"https://developer.mozilla.org/en-US/docs/Web/CSS/Guides",
      setup:"CSS is a styling language that controls document presentation, not a general-purpose programming language. Link a .css file to HTML and inspect it in browser developer tools; this runner does not render CSS.",
      stages:[
        ["CSS foundations","Beginner",[
          S("Selectors and declarations","rule set","A CSS rule has a selector for matching elements and declarations that assign property values.",".notice {\n  color: navy;\n  padding: 1rem;\n}","The dot selects class notice; color and padding set text and inner spacing. Here 1rem is based on the computed font size of the root html element; em is based on the styled element's computed font size for padding.","The browser matches elements, computes declarations, then paints the result.","Style a notice with readable color, background, and spacing.","A missing brace can make later declarations parse incorrectly.","Inspect an element matching more than one selector."),
          S("Cascade and specificity","cascade","The cascade resolves competing declarations by priority, specificity, and source order.",".card { color: #222; }\nmain .card { color: #064; }","Both selectors match, but main .card is more specific.","The browser compares priority first, then specificity, then source order.","Remove an unnecessary override instead of adding !important.","Source order alone does not decide between selectors with different specificity.","Add a class and see which declaration wins.","cascade priority","Specificity is only one part of the cascade."),
          S("Box sizing and layout dimensions","box model","Content, padding, border, and margin make up the box model; border-box includes padding and border in a declared width.","* { box-sizing: border-box; }\n.panel { width: 20rem; padding: 1rem; border: 1px solid; }","The declared width includes content and internal spacing; margin stays outside.","The browser computes the content size from the chosen box-sizing rule.","Make two cards have the same outer width.","Without border-box, padding adds to the declared width.","Check long content at a narrow viewport.")
        ]],
        ["Layout and responsive design","Intermediate",[
          S("Align toolbars with Flexbox","flex container","Flexbox distributes children along one main axis and aligns them across the other axis.",".toolbar { display:flex; justify-content:space-between; align-items:center; gap:1rem; }","justify-content controls the main axis; align-items controls the cross axis.","The browser lays children out in a row, spaces them, then aligns their centers.","Build a toolbar that can wrap on a phone.","Fixed widths can force overflow instead of useful wrapping.","Try long translated labels."),
          S("Compose page layouts with Grid","grid track","Grid arranges content in rows and columns; fractional units divide available space after minimum constraints.",".layout { display:grid; grid-template-columns:minmax(0, 2fr) minmax(14rem, 1fr); gap:1.5rem; }","The flexible first track receives about twice the available share; minmax constrains each track.","The browser computes track minimums, distributes space, and places children.","Build an article with a secondary navigation column.","A bare 1fr may still overflow due to minimum content size.","Try a long URL and a one-column phone layout."),
          S("Respond to viewport and preferences","media query","A media query applies styles when an environment condition, such as viewport width or reduced motion, matches.",".columns { display:grid; grid-template-columns:1fr 1fr; }\n@media (max-width:42rem) { .columns { grid-template-columns:1fr; } }","The narrow rule replaces two columns with one when the condition matches.","The browser reevaluates the condition as viewport width changes.","Make a two-column page readable on mobile and at zoom.","One chosen breakpoint may leave awkward intermediate widths.","Check just above and below the breakpoint.")
        ]],
        ["Accessible systems and performance","Advanced",[
          S("Design with custom properties","custom property","A custom property stores a reusable style value that can be overridden through the cascade.",":root { --space: .5rem; --surface: #fff; }\n.card { padding:var(--space); background:var(--surface); }","Tokens name shared decisions; var reads the computed value on the consuming element.","Root defaults inherit, while a theme can override the same token.","Define color, spacing, and type tokens for two themes.","Unset or invalid variables can make a declaration unusable.","Check contrast and forced-colors mode."),
          S("Respect motion and contrast settings","prefers-reduced-motion","A media feature lets styles respond to user preferences such as reduced motion.","@media (prefers-reduced-motion: reduce) { .spinner { animation:none; } }","Decorative animation is removed; essential status must remain visible in another way.","The browser applies the rule when the user preference is active.","Audit motion and focus states against preference settings.","Removing all visual state can make interaction unclear.","Test status changes with animation disabled."),
          S("Measure layout and rendering cost","layout shift","A layout shift is unexpected movement of visible content; reserving media dimensions reduces it.","img { width:100%; height:auto; }\n.hero { aspect-ratio:16 / 9; }","The browser knows the image box before the image finishes loading.","A reserved box lets later content keep its position while the image loads.","Profile a page and reserve space for media.","Broad will-change hints consume memory without fixing the cause.","Test slow loading and failed images.")
        ]],
        ["Capstone: maintainable design system","Professional",[
          S("Capstone: build a responsive component system","design token","A design token is a named choice such as a color, spacing, or type scale used across components.",":root { --brand:#174c76; --card-radius:.75rem; }\n.card { border-radius:var(--card-radius); }","Components consume shared values instead of repeating literals.","Inventory repeated choices, define tokens, build components, and test themes and layouts.","Create navigation, cards, forms, status messages, and a responsive dashboard with release notes.","Avoid one-off overrides that violate component accessibility.","Check contrast, 320px reflow, zoom, keyboard focus, and reduced motion.","design system","A token names a decision; a design system also includes component behavior and guidance."),
          S("Organize cascade layers and component states","cascade layer","Cascade layers group rules into explicit priority groups for a growing stylesheet.","@layer reset, components, utilities;\n@layer components { .button { padding:.75rem 1rem; } }","The declared layer order is resolved before selector specificity among normal declarations.","The browser selects the winning layer and then resolves rules within it.","Separate reset, components, and utilities with documented ownership.","Unplanned layers can make overrides more confusing.","Test focus, disabled, error, and high-contrast states."),
          S("Ship and verify visual changes","visual regression","A visual regression review compares rendered results across changes but cannot prove behavior or accessibility.",("desktop and mobile\nfocus and error states\nreduced motion"),"Each comparison covers a particular viewport and state, not every possible interaction.","Capture a baseline, compare a focused change, then manually test keyboard and preference states.","Document browser support, accessibility review, performance evidence, and rollback.","A matching screenshot cannot prove readable content or keyboard access.","Test real content and a rollback path.")
        ]]
      ]
    },
    {
      id:"bash", name:"Bash", kind:"Shell and scripting language", icon:"$ ", color:"#4eaa25", ext:"sh", docs:"https://www.gnu.org/software/bash/manual/",
      setup:"Bash is a command shell and scripting language. Linux and macOS commonly provide it; Windows users can use WSL or Git Bash. This course does not execute shell scripts.",
      stages:[
        ["Shell fundamentals","Beginner",[
          S("Commands, arguments, and quoting","argument","A command receives arguments; quoting controls how Bash groups words and expands special characters.","printf '%s\\n' 'two words'","The quotes keep the text with a space in one argument; %s is a format placeholder.","Bash parses the command and printf writes the single text argument on a line.","Print a filename containing spaces without splitting it.","An unquoted variable undergoes word splitting and wildcard expansion.","Try an empty value and a filename containing *."),
          S("Variables and parameter expansion","parameter expansion","Variables store text; $name reads a value and double quotes preserve it as one argument.","name='Ada Lovelace'\nprintf 'Hello, %s\\n' \"$name\"","Assignments have no spaces around =; double quotes allow expansion but preserve word boundaries.","Bash stores the string, expands it within quotes, and passes one greeting argument.","Store a directory path and print it safely.","Writing name = value attempts to run a command named name.","Handle an unset optional value.","variable expansion","Single quotes suppress expansion; double quotes allow it."),
          S("Working directory and paths","working directory","Relative paths are resolved from the current working directory, shown by pwd and changed with cd.","pwd\ncd \"$HOME/project\"\nprintf '%s\\n' \"$PWD\"","$HOME names the home directory; quote paths to preserve spaces.","The shell changes directory and then prints its new path.","Check for a relative input file before processing it.","Assuming a script starts in one directory makes paths fragile.","Run from a different working directory.")
        ]],
        ["Control flow and composition","Intermediate",[
          S("Branch on exit status","exit status","A command reports success with status zero and failure with a nonzero status.","if grep -q 'ERROR' app.log; then\n  printf 'Errors found\\n'\nelse\n  printf 'No errors\\n'\nfi","if tests grep's status; -q suppresses matching text but preserves success information.","grep scans the file and Bash selects the branch based on whether a match exists.","Handle match, no match, and unreadable file.","String tests such as [ \"$value\" ] are not numeric comparisons.","Test a missing file separately.","return code","An exit status is a small integer; output text is separate."),
          S("Connect commands with pipelines","pipeline","A pipeline sends one command's standard output to the next command's standard input.","printf '%s\\n' pear apple pear | sort | uniq -c","Sorting groups identical lines so uniq can count them.","printf emits lines, sort orders them, then uniq counts adjacent repeats.","Count records in a text file and keep useful diagnostics.","Without pipefail a pipeline may hide an earlier command failure.","Test empty and unreadable files."),
          S("Functions and argument validation","function","A Bash function groups commands under a name and can validate its positional arguments.","greet() {\n  local name=$1\n  printf 'Hello, %s\\n' \"$name\"\n}\ngreet 'Sam Lee'","local limits the variable to the function; quoting preserves the argument.","The call binds one argument to name and prints one line.","Write a function requiring a directory argument.","Returning text through exit status does not work.","Call with missing, empty, and spaced values.")
        ]],
        ["Safe automation and verification","Advanced",[
          S("Clean up temporary resources with traps","trap","A trap runs cleanup code when a shell exits or receives a handled signal.","tmp=$(mktemp)\ncleanup() { rm -f -- \"$tmp\"; }\ntrap cleanup EXIT","mktemp creates a unique path; -- ends rm option parsing.","The cleanup function runs when the script exits.","Add cleanup for a temporary working file.","Cleanup may fail or hide the original error if poorly designed.","Interrupt the script and check unrelated files remain untouched."),
          S("Validate paths and avoid option injection","option injection","Option injection occurs when data beginning with a dash is treated as a command option.","rm -- \"$target\"","-- prevents a dash-leading target from being parsed as an rm option; validate the allowed directory too.","The path remains one argument and option parsing has ended.","Design a script that only removes files within a workspace.","Quoting preserves argument boundaries but does not authorize the target.","Try ../secret, an absolute path, and --help.","path traversal","Shell quoting protects parsing; it does not prove path authorization."),
          S("Lint and test shell behavior","ShellCheck","ShellCheck flags suspicious shell patterns; syntax checking and behavioral tests cover different problems.","shellcheck backup.sh\nbash -n backup.sh","ShellCheck analyzes likely mistakes; bash -n parses syntax without running the program.","Run static checks, then exercise controlled test cases in a temporary directory.","Check missing input, successful output, and failed copy behavior.","Syntax validity does not prove paths or failure handling are safe.","Test spaces, newlines, and leading dashes in filenames.")
        ]],
        ["Capstone: dependable backup automation","Professional",[
          S("Capstone: implement a verified backup CLI","idempotence","An idempotent operation can be repeated without causing unintended extra effects.","set -euo pipefail\nsrc=$1\ndest=$2\n[[ -d \"$src\" && -d \"$dest\" ]] || exit 2","Strict options improve visibility, but explicit validation and checked commands remain necessary.","Validate paths, stage the copy, verify it, publish it, and retain the previous good version.","Build a Bash backup command with dry-run, checksums, logs, tests, and restore instructions.","Do not overwrite the last good backup before a new copy is verified.","Test spaces, permissions, interruption, disk-full, repeat runs, and restore.","Capstone","An integrated project combining shell parsing, failure handling, operations, and delivery."),
          S("Write an operator runbook and recovery drill","runbook","A runbook explains normal use, expected evidence, failure response, and recovery steps.","preflight -> stage -> verify -> publish -> log -> restore drill","A sequence lets an operator identify the last completed stage.","Simulate a partial copy and follow the documented recovery procedure.","Document failures, restore steps, owners, and retained versions.","A log that says done without verification is weak evidence.","Practice restoring after interruption."),
          S("Package a stable command-line contract","CLI contract","A CLI contract defines arguments, environment, exit codes, output streams, and supported behavior.","Usage: backup.sh [--dry-run] SOURCE DEST\n0 success; 2 bad input; 1 operational failure","Stable outputs and codes let scripts and people interpret results.","Parse options, validate input, keep diagnostics on stderr, and publish a tagged version.","Deliver usage, dependency list, tests, release note, and rollback path.","Never silently swallow errors or log secrets.","Run on supported Bash versions from a clean checkout.")
        ]]
      ]
    },
    {
      id:"powershell", name:"PowerShell", kind:"Shell and scripting language", icon:"PS", color:"#5391fe", ext:"ps1", docs:"https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/01-getting-started?view=powershell-7.5",
      setup:"PowerShell is a shell and scripting language that commonly passes .NET objects through its pipeline. Windows includes Windows PowerShell; PowerShell 7 is cross-platform. This project does not execute PowerShell scripts.",
      stages:[
        ["Commands and objects","Beginner",[
          S("Discover commands and inspect objects","cmdlet","A cmdlet commonly uses Verb-Noun naming and returns structured objects with properties.","Get-Process | Select-Object -First 2","Get-Process emits process objects; Select-Object returns a small sample.","The pipeline passes objects, not just formatted text.","Find a file-listing command and inspect properties with Get-Member.","Formatting for display too early turns useful objects into text.","Compare object properties before and after Format-Table."),
          S("Variables and string expansion","variable","PowerShell variables start with $; double-quoted strings expand values and single-quoted strings are literal.","$name = 'Mira'\n\"Hello, $name\"","The assignment stores a string; the expandable string inserts its value.","The interpreter creates the variable and outputs the greeting.","Create a message with a name and count.","Building commands from untrusted text can execute unintended input.","Try empty and apostrophe-containing strings."),
          S("Filter and select properties","property","Where-Object filters objects by properties and Select-Object keeps selected properties.","Get-ChildItem -File | Where-Object Length -gt 0 | Select-Object Name, Length","-File emits file objects only; Length is numeric, and output remains structured objects.","Get-ChildItem -File emits files from the current directory. Where-Object keeps files whose Length is greater than zero, and Select-Object passes on only Name and Length.","List files larger than a chosen size.","Filtering formatted display strings discards the original object shape.","Test empty files, directories, and hidden files.")
        ]],
        ["Functions and modules","Intermediate",[
          S("Define functions with typed parameters","parameter","A function parameter describes reusable input and can constrain its type.","function Get-Double { param([int]$Value) $Value * 2 }","param declares an integer input; the final expression is emitted to the output stream.","The call binds a value, multiplies it, and emits an integer object.","Require a positive count and reject invalid values.","PowerShell functions can emit unintended output from any command.","Test zero, negative, and nonnumeric inputs."),
          S("Catch terminating errors deliberately","terminating error","A terminating error stops normal flow and can be handled by try/catch.","try {\n  Get-Content -LiteralPath $path -ErrorAction Stop\n}\ncatch {\n  $failureType = $_.Exception.GetType().Name\n  Write-Verbose \"Read error type: $failureType\"\n  throw 'Could not read the requested file.'\n}","LiteralPath avoids wildcard expansion; Stop makes a nonterminating cmdlet error catchable. The catch emits a generic terminating message while optional verbose diagnostics reveal only the exception type.","A valid path emits content. A missing path enters catch, skips later normal statements, and raises the generic failure; verbose mode can identify the error class without showing the path.","Handle a missing file with a clear diagnostic and ensure the calling function reports failure rather than successful empty output.","Interpolating the full automatic error record can disclose paths or private exception details.","Test missing, empty, and unreadable files."),
          S("Package commands as modules","module","A PowerShell module groups reusable commands and exports a documented public interface.","# Save as CourseTools.psm1\nfunction Get-Double { param([int]$Value) $Value * 2 }\nfunction Get-InternalLabel { 'private helper' }\nExport-ModuleMember -Function Get-Double\n\n# Save beside the module as Consumer.ps1\nImport-Module (Join-Path $PSScriptRoot 'CourseTools.psm1')\nGet-Double 4","Export-ModuleMember belongs inside the .psm1 file; the consumer imports the module by a path rooted at its own script directory.","When Consumer.ps1 runs, Import-Module loads CourseTools.psm1 and exposes Get-Double. The command emits 8; Get-InternalLabel remains private to module consumers.","Create a script module with one exported command and a private helper; import it from another working directory using a stable module path.","Module initialization code runs when imported, and Export-ModuleMember fails when invoked outside a module.","Import it in a clean session from another directory and verify the private helper is not exported.")
        ]],
        ["Automation safety and tests","Advanced",[
          S("Preserve objects through the pipeline","pipeline object","PowerShell pipeline stages can filter and transform typed objects with named properties.","Get-Service | Where-Object Status -eq 'Running' | Select-Object Name, Status","Status is a property; selecting fields does not flatten them into display text.","Running services remain structured for a later export.","Create a machine-readable report and a separate display view.","Format-Table is for display, not Export-Csv input.","Test no results and permission failures."),
          S("Validate paths and privilege boundaries","path validation","A script should validate paths and capabilities explicitly; execution policy is not a security sandbox.","$path = Join-Path $root $name\nif (-not (Test-Path -LiteralPath $path)) { throw 'Not found' }","Join-Path builds a path and LiteralPath prevents wildcard parsing; ensure the result stays under the allowed root.","The script combines, validates, then rejects a missing target.","Accept a filename only beneath a chosen directory.","Quoting and Join-Path do not prevent path traversal by themselves.","Try ../outside, absolute paths, and wildcards.","execution policy","Execution policy affects script loading but is not an application security boundary."),
          S("Test behavior with Pester","Pester","Pester checks observable behavior of functions, modules, and scripts.","Describe 'Get-Double' { It 'doubles zero' { Get-Double 0 | Should -Be 0 } }","Describe groups behavior; It names a requirement; Should asserts a result.","The test invokes the function and compares its output.","Add tests for validation and errors with temporary files.","One happy-path test says little about side effects.","Test malformed input and cleanup after failure.")
        ]],
        ["Capstone: inventory report module","Professional",[
          S("Capstone: build an inventory reporting module","pipeline contract","A pipeline contract defines stable output objects, input validation, error behavior, and compatibility.","Get-ChildItem -LiteralPath $Root -File | Select-Object Name, Length","File objects are projected into a documented report shape.","Validate the root, enumerate entries, create a stable model, then export it.","Build a cross-platform inventory module with CSV/JSON output, Pester tests, and runbook.","Do not include credentials or execute caller-provided commands.","Test empty roots, Unicode names, denied folders, and repeatable output.","Capstone","This integrated project uses object pipelines, modules, tests, and operational contracts."),
          S("Separate data and diagnostics","error stream","PowerShell provides distinct output, error, warning, verbose, and debug streams.","Write-Verbose 'Scanning'; Write-Warning 'Skipped entry'","Diagnostics can be enabled without mixing them into promised report data.","The caller captures report objects separately from messages.","Define fatal errors, warnings, and stable output.","Writing status text to success output corrupts downstream data.","Capture output with verbose logging enabled."),
          S("Version and release a module","semantic version","A semantic version signals compatibility intent through major, minor, and patch numbers.","1.4.2 -> 1.5.0 feature\n1.4.2 -> 2.0.0 breaking change","Document what compatibility each change level promises.","Clean-install the module, import it, run tests, then tag a release.","Publish compatibility, dependencies, notes, and rollback.","A local cached module can hide a packaging defect.","Verify from an empty environment.")
        ]]
      ]
    },
    {
      id:"kotlin", name:"Kotlin", kind:"Programming language", icon:"K", color:"#7f52ff", ext:"kt", docs:"https://kotlinlang.org/docs/",
      setup:"Use Kotlin 1.9 or newer with a supported JDK for JVM development; Gradle is common project tooling. The sealed data object example depends on Kotlin 1.9. This course does not run Kotlin code.",
      stages:[
        ["Kotlin foundations","Beginner",[
          S("Use val, var, and inferred types","val","Kotlin infers local types; val cannot be reassigned and var can.","val name = \"Nia\"\nvar visits = 1\nvisits += 1","String and Int are inferred from initial values.","The binding is created, then visits increases by one.","Track an immutable course name and a changing count.","Using var everywhere permits accidental reassignment.","Try a value too large for Int.","immutable binding","val prevents rebinding but does not make referenced objects deeply immutable."),
          S("Functions and expression bodies","function type","Kotlin functions declare parameter and return types; an expression body uses = for its result.","fun double(value: Int): Int = value * 2\nprintln(double(4))","The type annotations constrain the input and output; the expression after = is returned.","The call passes 4, calculates 8, and prints it.","Write a typed minutes-to-seconds helper.","A block-bodied function must return on every required path.","Check zero and a large value."),
          S("when expressions and ranges","when expression","when chooses a branch and can return its value; ranges can include or exclude their end.","val label = when (score) {\n  in 90..100 -> \"high\"\n  in 0 until 90 -> \"review\"\n  else -> \"invalid\"\n}",".. includes the endpoint; until excludes its endpoint; else covers remaining values.","Kotlin evaluates cases in order and binds one result to label.","Classify a score and make invalid inputs explicit.","Overlapping ranges can make a branch unreachable.","Test just below and above each boundary.")
        ]],
        ["Collections and domain types","Intermediate",[
          S("Transform collections with map and filter","higher-order function","map transforms each item; filter keeps matching items, and both accept lambdas.","val doubled = listOf(1,2,3).map { it * 2 }.filter { it > 2 }","it is the lambda's single input; map preserves item count before filtering.","The list is doubled to 2,4,6, then 4 and 6 remain.","Transform scores without changing the source list.","Large eager chains may allocate intermediate collections.","Test empty and negative values."),
          S("Model finite states with sealed types","sealed hierarchy","A sealed class or interface limits its direct alternatives so when can be checked for exhaustive handling.","sealed interface State\ndata object Loading : State\ndata object Empty : State\ndata class Ready(val rows: List<String>) : State\ndata class Failed(val reason: String) : State\n\nfun render(state: State): String = when (state) {\n  Loading -> \"Loading\"\n  Empty -> \"No results\"\n  is Ready -> \"Ready: ${state.rows.size}\"\n  is Failed -> \"Failed\"\n}","Each subtype models one state, with data only where needed. The when expression returns a String, and Kotlin checks that every sealed alternative is handled.","render(Ready(listOf(\"A\"))) matches Ready, reads its one row, and returns \"Ready: 1\". Loading, Empty, and Failed each produce their own safe label.","Represent loading, nonempty success, empty success, and failure as separate states, then render all four with an exhaustive when.","Several unrelated booleans can represent impossible combinations; Ready(emptyList()) is still constructible, so normalize empty results or enforce that invariant at the boundary.","Distinguish a successful empty result from an error and test every branch."),
          S("Handle nullable values safely","nullable type","A type ending in ? may contain null; safe calls and Elvis provide explicit behavior.","val nickname: String? = profile.nickname\nval label = nickname?.uppercase() ?: \"GUEST\"","?. skips the call on null; ?: supplies the fallback.","A present value is uppercased; null produces GUEST.","Format an optional display name without force-unwrapping.","!! can throw if the value is absent.","Test null, empty, and whitespace strings.")
        ]],
        ["Coroutines and production design","Advanced",[
          S("Suspend without blocking a thread","suspending function","A suspending function may pause within coroutine execution and resume later; suspend does not itself create a thread.","suspend fun load(id: String): Item = api.fetch(id)","suspend marks the boundary where work may suspend; dispatchers control execution context.","The call awaits the API result and resumes with an Item or propagates an error.","Separate UI work from I/O and support cancellation.","Launching work in a global scope detaches it from lifecycle.","Test slow response, failure, and cancellation.","coroutine","A coroutine is structured asynchronous work, not necessarily a dedicated thread."),
          S("Use structured concurrency","structured concurrency","Child coroutines belong to a parent scope whose lifetime and failures coordinate their work.","suspend fun refresh() = coroutineScope {\n  val a = async { loadA() }\n  val b = async { loadB() }\n  combine(a.await(), b.await())\n}","async starts related work; await obtains results within the parent scope.","Independent calls run concurrently; the scope completes when its children finish.","Fetch two resources concurrently and propagate cancellation.","Unstructured jobs can leak and hide failures.","Test one child failing while the other is active."),
          S("Defend Java interoperability boundaries","platform type","Java APIs may provide uncertain nullability information to Kotlin, so validate values at the boundary.","val raw: String? = javaApi.readName()\nval name = requireNotNull(raw) { \"Name required\" }","An uncertain Java return is treated as nullable and checked before use.","The check returns a String or raises a clear argument failure.","Wrap a Java library behind a Kotlin interface.","Assuming Java results are non-null defers failure.","Test null and unexpected exceptions.")
        ]],
        ["Capstone: concurrent catalog service","Professional",[
          S("Capstone: create a testable catalog service","repository boundary","A repository interface separates domain behavior from local or remote storage.","interface Catalog { suspend fun find(id: String): Item? }\nclass Find(private val catalog: Catalog) { suspend operator fun invoke(id: String) = catalog.find(id) }","The interface states the dependency; the use case delegates without constructing network details.","Validate an id, invoke the repository, and return a domain result.","Build a typed catalog client with cancellation, tests, Gradle packaging, and operations notes.","Do not expose raw transport errors or secrets to callers.","Test not-found, invalid IDs, timeout, concurrent calls, and offline behavior.","Capstone","This integrates Kotlin types, coroutines, testing, boundaries, and release practice."),
          S("Profile latency and allocation","benchmark","A benchmark compares workload measurements under controlled setup and representative inputs.","warm up -> measure -> profile allocations -> compare","Use a realistic workload and the project's chosen benchmark tool.","Record baseline, change one measured cause, and repeat under the same conditions.","Set latency and resource budgets.","Microbenchmarks may omit network and contention costs.","Measure cold and warm paths."),
          S("Build and release with Gradle","build artifact","A build artifact is a versioned output that can be installed or deployed.","./gradlew test\n./gradlew build","The wrapper pins the project's Gradle version for consistent local and CI behavior.","CI resolves declared dependencies, tests source, and packages output.","Document JDK support, configuration, health checks, and rollback.","A developer cache can hide missing dependencies.","Build from a clean checkout.")
        ]]
      ]
    },
    {
      id:"swift", name:"Swift", kind:"Programming language", icon:"S", color:"#f05138", ext:"swift", docs:"https://developer.apple.com/swift/get-started/",
      setup:"Install Swift on a supported system. Apple app development uses macOS and Xcode; command-line Swift also runs on other supported platforms. The sample uses explicit existential syntax (any Searchable), introduced in Swift 5.6 by SE-0335. Swift 6 language mode alone does not require explicit any universally; the ExistentialAny upcoming-feature flag can opt in to enforcement. This course does not execute Swift.",
      stages:[
        ["Swift values and control flow","Beginner",[
          S("Constants and variables","let","Swift uses let for a constant binding and var for a value that can change.","let course = \"Swift\"\nvar completed = 0\ncompleted += 1","The compiler infers String and Int; completed can change but course cannot be rebound.","The declarations run, then completed becomes 1.","Use let for a fixed course title and var for changing progress.","Assigning to let is a compile-time error.","Try a large integer and consider platform width."),
          S("Functions and argument labels","argument label","A function can use a caller-facing label and a different internal parameter name.","func greet(person name: String) -> String { \"Hello, \\(name)!\" }\ngreet(person: \"Lee\")","person labels the call, name is local, and -> String describes the result.","The call binds Lee, interpolates it, and returns a String.","Write a conversion function with a labeled unit.","Ignoring external labels can make call sites unclear.","Use an unlabeled parameter only when that call reads naturally."),
          S("Switch over ranges and values","switch","Swift switch must handle all cases and can use inclusive or half-open ranges.","let score = 90\nswitch score {\ncase 90...100: print(\"high\")\ncase 0..<90: print(\"review\")\ndefault: print(\"invalid\")\n}","... includes both bounds; ..< excludes its upper bound.","Swift executes the matching case and prints its label.","Classify valid scores and explain the default.","A missing case needs a default or exhaustive alternatives.","Test negative and endpoint values.")
        ]],
        ["Optionals and value modeling","Intermediate",[
          S("Unwrap optionals with if let","optional","An optional is a value or nil; optional binding unwraps only when a value is present.","if let email = account.email { print(email.lowercased()) } else { print(\"No email\") }","Inside the first branch email is a nonoptional String.","Swift selects the branch based on whether the optional contains a value.","Format an optional phone number safely.","Force-unwrapping nil can stop the program.","Test nil and empty string separately."),
          S("Model states with structs and enums","enum","An enum names finite alternatives and can carry different associated values for each case.","struct Item { let id: Int }\nenum Status { case waiting, ready(Item), failed(String) }","ready carries an Item and failed carries an explanation.","A switch can extract the associated value for the matching state.","Model loading, success, and error outcomes.","Separate booleans can encode contradictory state.","Add an explicit successful-empty state.","associated value","Data attached to one enum case is an associated value, not a separate property shared by all cases."),
          S("Define behavior with protocols","protocol","A protocol lists behavior requirements that unrelated types can implement.","protocol Searchable { var id: String { get } }\nextension Searchable { func logID() { print(\"default: \\(id)\") } }\nstruct Article: Searchable { let id: String }\nstruct FeaturedArticle: Searchable {\n  let id: String\n  func logID() { print(\"featured: \\(id)\") }\n}\nArticle(id: \"a-6\").logID()\nlet featured = FeaturedArticle(id: \"a-7\")\nfeatured.logID()\nlet erased: any Searchable = featured\nerased.logID()","Article and FeaturedArticle both satisfy the id requirement. FeaturedArticle adds a same-named method, but logID itself is not a protocol requirement.","Article prints default: a-6; the concrete FeaturedArticle prints featured: a-7; the same value through any Searchable prints default: a-7 because Swift selects the extension-only method statically.","Create two searchable model types and compare a concrete call with a call through any Searchable.","Protocols should expose required behavior, not incidental implementation details.","Test value and reference type conformers and verify dispatch through a concrete value and an existential.")
        ]],
        ["Concurrency and memory","Advanced",[
          S("Await asynchronous work","async function","An async function may suspend; await marks a suspension point, and throws describes failure.","func load() async throws -> [Item] {\n  try Task.checkCancellation()\n  return try await service.fetch()\n}","Cancellation is checked before awaiting the service; errors propagate through throws.","The task checks cancellation, awaits a result, then returns or throws.","Add cancellation to a paginated fetch.","async does not guarantee background-thread execution.","Test cancellation before, during, and after work."),
          S("Protect state with actors","actor","An actor isolates mutable state so concurrent callers cannot mutate it unsafely.","actor Cache { private var values: [String: Data] = [:]\n func value(_ key: String) -> Data? { values[key] }\n}","Actor-isolated state is accessed through its boundary.","The actor handles each state access without a data race.","Design a cache that deduplicates concurrent misses.","Suspension between actor calls can still allow interleaving.","Test two simultaneous requests for the same key."),
          S("Manage ARC ownership","ARC","Automatic Reference Counting releases class instances after their strong references end; weak references avoid some cycles.","class Owner { weak var delegate: Listener? }","weak does not keep the listener alive and becomes nil after deallocation.","ARC tracks strong edges and releases an object when no strong roots remain.","Review a callback graph for cycles.","ARC does not automatically collect strong reference cycles.","Test deallocation during a callback.")
        ]],
        ["Capstone: resilient Swift client","Professional",[
          S("Capstone: build a typed asynchronous client","result model","A result model separates success from expected failure cases so callers can respond consistently.","enum CatalogResult { case found(Item); case missing; case unavailable(Error) }","Each case carries only the information appropriate to that outcome.","A transport adapter maps raw responses into domain outcomes; the caller handles each case.","Build a Swift package with async fetch, actor cache, validation, tests, and sample integration.","Keep raw transport detail and secrets inside the adapter.","Test malformed responses, offline mode, cancellation, cache races, and platform support.","Capstone","This project integrates typed outcomes, async work, ownership, testing, and deployment."),
          S("Profile performance with Instruments","Instruments","Instruments measures time, allocation, and contention on supported Apple platforms.","baseline -> profile -> change one cause -> remeasure","Compare identical workloads and record device and OS conditions.","Profile identifies a measured hotspot; repeat after one focused change.","Set latency and memory budgets.","A microbenchmark may not represent network and UI costs.","Check cold launch and large result sets."),
          S("Publish with Swift Package Manager","Swift Package Manager","Swift Package Manager declares source targets and dependencies in Package.swift.","swift test\nswift build -c release","Tests and release builds check different stages of the package.","A clean build resolves declared dependencies, compiles, and tests.","Document supported toolchains, privacy, release tags, and rollback.","Local caches can hide undeclared dependencies.","Build from a clean checkout.")
        ]]
      ]
    },
    {
      id:"dart", name:"Dart", kind:"Programming language", icon:"D", color:"#0175c2", ext:"dart", docs:"https://dart.dev/language",
      setup:"Install the Dart SDK for packages and command-line programs. Flutter includes Dart tooling for UI projects. This local course does not invoke Dart or Flutter.",
      stages:[
        ["Dart values and functions","Beginner",[
          S("Use var, final, and const","final","var infers a local type; final assigns once at runtime, while const requires a compile-time constant.","var count = 2;\nfinal label = 'Dart';\ncount += 1;","count is mutable; label cannot be reassigned; const is stricter about when its value is known.","The analyzer infers types and increments count.","Choose final for a value that should not be reassigned.","dynamic removes helpful static checks.","Try assigning null to a non-nullable value."),
          S("Named parameters and functions","named parameter","Named parameters make optional arguments explicit and can require a value.","String greet({required String name, String title = 'Learner'}) => '$title $name';","required enforces name; title has a default; => returns one expression.","The call supplies name and uses the default title.","Write a formatter with required id and optional label.","An empty string is present even though it may be invalid.","Test defaults and custom values."),
          S("Lists, sets, and maps","collection literal","Collection literals create ordered Lists, unique Sets, and key-value Maps.","final scores = <int>[8,10,10];\nfinal unique = <int>{...scores};","The generic parameter constrains items; spreading into a set removes duplicates.","The list retains duplicates and order; the set keeps unique values.","Count unique values while preserving the source list.","A Set is wrong when duplicate count or indexed positions matter.","Test empty input and missing map keys.")
        ]],
        ["Classes and asynchronous data","Intermediate",[
          S("Construct and validate domain classes","factory constructor","A factory constructor controls how an instance is returned and can normalize or validate input.","class User { User._(this.id); final String id; factory User.parse(String s) => User._(s.trim()); }","The private constructor controls creation; the public factory trims input before constructing.","User.parse normalizes the string then returns a User.","Reject blank identifiers before construction.","A factory must make failure behavior explicit.","Test whitespace and duplicate IDs."),
          S("Use null safety","nullable type","A type marked with ? may contain null; type tests, trim, ?. and ?? make external optional text explicit.","final Object? rawNickname = profile['nickname'];\nfinal String? nickname;\nif (rawNickname == null) {\n  nickname = null;\n} else if (rawNickname is String) {\n  nickname = rawNickname;\n} else {\n  throw const FormatException('nickname must be a string');\n}\nfinal normalizedNickname = nickname?.trim();\nfinal label = normalizedNickname == null || normalizedNickname.isEmpty\n    ? 'GUEST'\n    : normalizedNickname.toUpperCase();","A type test accepts only a String or null; unexpected JSON types take an explicit parse-error path. trim removes surrounding whitespace before the display rule treats null or blank text as absent.","A String nickname such as ' kai ' becomes KAI. Null, empty, and whitespace-only values select GUEST; an integer produces FormatException rather than an uncaught cast TypeError.","Parse optional JSON properties safely, normalize accepted text, use a display fallback for null or blank input, and report a controlled error for the wrong type.","?? alone handles absence, not malformed data or blank text; ! asserts presence and can throw.","Test null, empty, whitespace-only, valid text, and an unexpected JSON type."),
          S("Await Futures and listen to Streams","Future","A Future resolves to one value or error; a Stream may produce multiple events.","final count = await loadCount();\nawait for (final tick in progress) { print(tick); }","await suspends until one result; await for consumes events until the stream ends.","The caller resumes with a count, then handles progress values in sequence.","Cancel stream subscriptions when the consumer is done.","An unclosed subscription may retain resources.","Test future error, stream completion, and cancellation.")
        ]],
        ["Flutter architecture and verification","Advanced",[
          S("Describe UI with immutable widgets","widget","Flutter widgets are immutable configuration objects composed into a tree that describes a user interface.","class CounterLabel extends StatelessWidget {\n final int count;\n const CounterLabel({super.key, required this.count});\n @override Widget build(context) => Text('Count: $count');\n}","Constructor input carries state; build returns a description of the current UI.","Flutter builds a Text widget from count and can rebuild when its configuration changes.","Keep display components separate from data loading.","Network calls in build may repeat on rebuild.","Test loading and count updates."),
          S("Move CPU work to isolates","isolate","An isolate has a separate memory and event loop and communicates by messages.","final parsed = await Isolate.run(() => parseLargeDocument(source));","The computation runs outside the current event loop and returns a sendable result.","The source is sent, parsed, and the result resumes the caller.","Move a measured CPU-heavy task behind a small API.","Spawning an isolate for tiny work can cost more than it saves.","Measure small and large inputs."),
          S("Test with controlled dependencies","test double","A test double replaces a dependency with predictable behavior for an isolated test.","class FakeClock implements Clock { DateTime now() => DateTime.utc(2025); }","The fake obeys the interface but supplies a fixed value.","The service reads the fake clock and produces deterministic output.","Inject storage, clock, or network APIs.","Overly detailed mocks can couple tests to implementation.","Test timeout and retry policies without network calls.")
        ]],
        ["Capstone: offline-aware Dart client","Professional",[
          S("Capstone: design a repository-backed feature","repository pattern","A repository combines remote and local sources behind a domain-facing API.","abstract interface class ItemRepository { Future<List<Item>> listItems(); Future<void> save(Item item); }","The interface describes operations without exposing storage details.","A use case reads a fresh cache or fetches, validates, and saves remote data.","Build a Dart package or Flutter feature with typed models, offline behavior, tests, and operations notes.","Define how stale local and remote results are reconciled.","Test offline startup, malformed JSON, duplicate writes, cancellation, and retries.","Capstone","This project combines null safety, async work, UI/data boundaries, tests, and delivery."),
          S("Measure frame and memory performance","frame budget","A frame budget is the time available to render a smooth screen update.","profile build -> record slow frame -> inspect -> remeasure","Measure on representative hardware; debug timing may differ from release.","Find expensive build or layout work and compare before and after.","Set accessibility and frame goals.","Average timing hides occasional long stalls.","Test large lists, text scaling, and slow networks."),
          S("Analyze and test package releases","pubspec","pubspec.yaml declares a Dart package's identity, SDK bounds, dependencies, and assets.","dart format .\ndart analyze\ndart test","Formatting, static analysis, and tests are separate checks.","CI resolves declared packages, analyzes source, and runs tests.","Document SDK bounds, APIs, dependency review, and release notes.","Overrides may hide consumer dependency failures.","Restore dependencies from a clean checkout.")
        ]]
      ]
    },
    {
      id:"scala", name:"Scala", kind:"Programming language", icon:"S", color:"#dc322f", ext:"scala", docs:"https://docs.scala-lang.org/scala3/",
      setup:"Install a supported JDK and Scala build tool such as sbt or scala-cli. Examples target Scala 3; Scala 2 and Scala 3 syntax and libraries differ. This course does not execute Scala.",
      stages:[
        ["Expressions and collections","Beginner",[
          S("Immutable vals and inferred types","val","A Scala val is an immutable binding; the compiler infers its type when possible.","val course = \"Scala\"\nvar count = 0\ncount += 1","val prevents rebinding course; var permits changing count.","Expressions evaluate in order and count becomes one.","Use val unless a value truly must change.","A val containing a mutable collection still allows collection mutation.","Test numeric overflow."),
          S("Functions and expression results","expression-oriented","Scala branches and methods produce values; the last expression in a block is its result.","def double(n: Int): Int = n * 2\nval label = if double(3) > 5 then \"large\" else \"small\"","The method declares types; if chooses and returns one string.","double(3) yields 6, so label becomes large.","Write a pure range-classification method.","A trailing Unit expression can change a block result.","Test both branches and the threshold."),
          S("Transform immutable collections","immutable collection","Collection transforms return results instead of changing the source collection.","val result = List(2,5,8).map(_ * 2).filter(_ > 5)","The placeholder is a one-argument lambda; map runs before filter.","The list becomes 4,10,16, then values above five remain.","Transform values without mutating the original list.","A short lambda can obscure multi-step behavior.","Test an empty list.")
        ]],
        ["Data modeling and FP","Intermediate",[
          S("Use enums for finite alternatives","enum","A Scala 3 enum declares named cases that can carry data.","enum Result:\n  case Found(value: String)\n  case Missing\n  case Failed(reason: String)","Found and Failed carry values; Missing is a distinct case.","A match inspects the case and exposes its payload.","Model success, not-found, and failure.","A wildcard can conceal a new unhandled case.","Test all cases."),
          S("Preserve failures with Either","Either","Either represents a left-side failure value or right-side success; Option only represents presence or absence.","enum LookupError:\n  case InvalidId, NotFound\n  case Storage(reason: String)\ncase class Item(id: String)\n\ndef readStore(id: String): Either[LookupError, Item] =\n  if id == \"db-down\" then Left(LookupError.Storage(\"unavailable\"))\n  else if id == \"x\" then Right(Item(id))\n  else Left(LookupError.NotFound)\n\ndef lookup(id: String): Either[LookupError, Item] =\n  if id.isEmpty then Left(LookupError.InvalidId)\n  else readStore(id)\n\n@main def demo(): Unit =\n  for id <- List(\"\", \"unknown\", \"db-down\", \"x\") do\n    println(id + \": \" + lookup(id))","The typed Item is the success value and each LookupError case remains distinct; the db-down ID simulates a storage failure.","The demo prints Left(InvalidId), Left(NotFound), Left(Storage(\"unavailable\")), and Right(Item(\"x\")) for the four sample IDs.","Distinguish invalid id, missing item, and storage failure.","Collapsing errors to None discards useful detail.","Test empty, unknown, db-down, and valid IDs.","right-biased Either","Option says whether a value exists; Either can explain why it failed."),
          S("Represent records with case classes","case class","A case class provides convenient immutable data construction, equality, and pattern matching.","case class User(id: Long, name: String)\nval User(id, name) = user","The pattern extracts the record fields.","Compiler-generated matching binds id and name.","Model an immutable order line.","A case class does not validate untrusted external data.","Validate fields before constructing a trusted value.")
        ]],
        ["Effects and JVM practice","Advanced",[
          S("Separate pure transformations from effects","pure function","A pure function depends on explicit inputs and produces no external side effect.","def normalize(raw: String): String = raw.trim.toLowerCase","The function reads only raw and returns a value.","The same input produces the same normalized result.","Keep parsing pure and isolate I/O.","Hidden global state breaks the assumption of purity.","Test locale-sensitive text."),
          S("Compose concurrent Futures","Future","A Future represents a result or failure that may arrive later.","val a = Future(fetchA(id))\nval b = Future(fetchB(id))\nval page = for x <- a; y <- b yield Page(x, y)","Independent futures start work; the comprehension combines results.","The page future completes after both inputs are available.","Set timeouts and recovery policy for service calls.","Blocking Await can exhaust request threads.","Test one slow and one failed call."),
          S("Profile JVM allocation and runtime","JVM profiling","A profiler measures CPU, allocation, garbage collection, and contention in a running JVM.","compile -> warm up -> profile -> compare","Scala compiles to JVM bytecode; JDK and workload affect runtime behavior.","The profiler samples a representative process and reveals hotspots.","Investigate measured allocations before changing collections.","Source brevity does not guarantee low allocation.","Compare cold and warmed-up behavior.")
        ]],
        ["Capstone: typed event processor","Professional",[
          S("Capstone: build a typed event service","algebraic data type","A sum of event variants and product data make domain events explicit and exhaustively handled.","enum Event:\n  case Added(id: String, amount: BigDecimal)\n  case Removed(id: String)\n  case Rejected(id: String, reason: String)","Each variant carries only the fields appropriate to its meaning.","Parse and validate inputs, transform with pure functions, then isolate persistence effects.","Build a replayable event service with typed parsing, tests, and release evidence.","Do not treat malformed external input as a valid domain event.","Test duplicates, ordering, invalid amounts, large streams, and replay.","Capstone","This project integrates Scala 3 types, transformations, tests, performance, and operations."),
          S("Check properties and counterexamples","property test","A property test generates many inputs to check a general rule and reports a counterexample.","normalize(normalize(x)) == normalize(x)","This states an idempotence property for any input x.","A generator supplies many values; a failing value disproves the rule.","Test invariants and seed repeatability.","A property can be wrong or incomplete.","Include Unicode, empty strings, and large values."),
          S("Build reproducible projects with sbt","sbt","sbt declares Scala projects, dependencies, tasks, testing, and packaging.","sbt clean test\nsbt package","Clean output before test catches reliance on stale generated files.","CI resolves dependencies, compiles modules, tests, and packages.","Document supported JDK and Scala versions.","A clean compile does not validate production configuration.","Build from a clean checkout.")
        ]]
      ]
    },
    {
      id:"r", name:"R", kind:"Programming language", icon:"R", color:"#276dc3", ext:"R", docs:"https://cran.r-project.org/manuals.html",
      setup:"Install R from CRAN; RStudio is optional. Examples use base R unless a package is named. Add-on package behavior can differ from R core; this course does not execute R.",
      stages:[
        ["Vectors and objects","Beginner",[
          S("Assign and inspect objects","assignment","R uses <- to bind values to names; str displays an object's structure.","scores <- c(82, 91, 76)\nstr(scores)","c combines values into a vector; str reports type and length.","The object holds three numeric values and str describes it.","Create a temperature vector and inspect it.","Using = in argument position differs from assignment context.","Try numeric, character, empty, and NA values."),
          S("Calculate across vectors","vectorization","Vectorized arithmetic applies an operation to every element without a hand-written loop.","prices <- c(10, 20, 30)\nwith_tax <- prices * 1.08","Multiplication is element-wise and leaves prices unchanged.","R creates a new scaled vector.","Convert a list of distances and compare results.","R may recycle a short vector unexpectedly.","Multiply vectors of different lengths."),
          S("Handle missing values","NA","NA represents missing data; many calculations propagate it unless handling is explicit.","x <- c(4, NA, 9)\nmean(x, na.rm=TRUE)","na.rm excludes missing values for this calculation.","The average of 4 and 9 is 6.5.","Count missing values before summarizing.","Replacing NA with zero changes the data meaning.","Test all-missing and empty vectors.")
        ]],
        ["Functions and data frames","Intermediate",[
          S("Write functions with named inputs","function","An R function packages logic and returns its final evaluated expression.","standardize <- function(x) {\n  x - mean(x)\n}","x is an argument; the final subtraction is returned.","R computes the mean, subtracts it from each element, and returns a vector.","Add checks for numeric input and missing values.","A final print or message can accidentally become the returned value.","Test zero-length and NA inputs."),
          S("Use data frames and factors","data frame","A data frame is a rectangular table with typed columns; factors represent categorical values.","people <- data.frame(name=c('Ana','Bo'), age=c(28,34))\npeople$age","$ selects a named column; rows align across columns.","The data frame contains two records and age returns its numeric column.","Summarize data by category.","Character and factor columns have different modeling behavior.","Test unused category levels and missing groups."),
          S("Import and validate data","data cleaning","Data cleaning makes assumptions about types, missingness, duplicates, and invalid values explicit.","raw <- read.csv(\n  'measurements.csv',\n  na.strings=c('', 'NA'),\n  colClasses=c(id='character', date='character')\n)\nrequired <- c('id', 'date', 'measurement')\nif (!all(required %in% names(raw))) stop('Missing required columns')\nif (nrow(raw) == 0L) stop('No measurement rows')\nraw$date <- as.Date(raw$date, format='%Y-%m-%d')\nif (anyNA(raw$date)) stop('Missing or invalid dates')\nstr(raw)","Import maps selected tokens to NA and explicitly keeps id and date text as character. as.Date then parses the declared YYYY-MM-DD format into Date values; any missing or invalid date stops the analysis.","A row with id 0012 retains its leading zeros as character text. A valid date becomes a Date value; a missing or malformed date stops before later calculations.","Import a CSV with explicit ID and date types, parse dates using the documented format, then validate required columns, identifiers, missingness, and plausible measurement ranges.","Automatic guessing can misread identifiers or dates; parsing a date without checking for NA can silently carry invalid input forward.","Test leading-zero IDs, valid dates, malformed dates, missing dates, missing columns, and empty input.")
        ]],
        ["Models and reproducibility","Advanced",[
          S("Fit and diagnose a model","model formula","An R formula describes response and predictors for statistical modeling functions.","fit <- lm(weight ~ height, data=people)\nsummary(fit)","The left side is the response; the right side names a predictor.","lm estimates a relationship and summary reports estimates and diagnostics.","Explain assumptions and uncertainty with the results.","Association does not prove causation.","Inspect residuals, outliers, and held-out evaluation."),
          S("Make analyses reproducible","seed","A random seed makes pseudo-random operations repeatable for a matching R environment.","set.seed(42)\nsample(1:10, 3)","The seed controls the random sequence; record data and package versions too.","The same environment can regenerate the sample.","Run an analysis from a clean project directory.","A seed cannot freeze changing external data or software.","Rerun without saved workspace state."),
          S("Test scripts with testthat","testthat","testthat checks expected function behavior and conditions for R projects.","test_that('centered mean is zero', {\n expect_equal(mean(standardize(c(2,4,6))), 0)\n})","The named expectation compares computed behavior with a required result.","The test calls the function and reports whether the assertion holds.","Test shape, types, missing data, and failures.","One sample does not cover the input domain.","Test empty, all-NA, and extreme values.")
        ]],
        ["Capstone: reproducible analysis package","Professional",[
          S("Capstone: deliver a defensible analysis","analysis pipeline","An analysis pipeline records how raw data become validated inputs, model outputs, and a reproducible report.","raw -> validate -> transform -> model -> diagnose -> report","Each stage has explicit inputs and outputs; preserve the original source.","A clean run validates assumptions, computes results, and writes documented outputs.","Build an R project with tests, data dictionary, uncertainty discussion, and report.","Do not publish private records or overstate observational evidence.","Test missing columns, changed inputs, outliers, and a clean rerun.","Capstone","This integrates vectors, statistics, tests, privacy, and reproducibility."),
          S("Profile transformations on real data","profvis","profvis visualizes profiling samples and call paths in R code.","Rprof('profile.out')\nresult <- transform_data(data)\nRprof(NULL)","Profile representative inputs and stop collection when work finishes.","Review sampled functions and repeat after one focused change.","Compare time and memory at multiple data sizes.","A synthetic small input may hide the actual bottleneck.","Measure realistic sizes and shapes."),
          S("Lock project dependencies with renv","renv","renv records package versions for a project so a compatible environment can be restored.","renv::snapshot()\nrenv::restore()","snapshot writes dependency state and restore recreates the project library.","A clean machine restores declared packages before tests and report generation.","Document license, provenance, CI, and archived outputs.","A lockfile does not grant data or toolbox access.","Restore and run from a fresh environment.")
        ]]
      ]
    },
    {
      id:"matlab", name:"MATLAB", kind:"Programming language", icon:"M", color:"#0076a8", ext:"m", docs:"https://www.mathworks.com/help/matlab/index.html",
      setup:"MATLAB is a commercial numerical computing environment and may require a MathWorks or institutional license. GNU Octave is a separate, partly compatible tool. This project runs neither.",
      stages:[
        ["Arrays and scripts","Beginner",[
          S("Create arrays and run scripts","matrix","MATLAB stores scalar and matrix values in arrays; square brackets create a row vector.","scores = [82 91 76];\naverageScore = mean(scores)","The vector has three elements; mean computes their average.","The result is stored in averageScore.","Calculate summary values for a row of measurements.","Row and column orientation affect matrix operations.","Try row, column, and empty arrays."),
          S("Use one-based indexing","one-based indexing","MATLAB indexes arrays starting at 1; end refers to the last position in a dimension.","values = [4 7 9];\nfirst = values(1);\nlast = values(end)","Parentheses index contents; end means the final element.","The values selected are 4 and 9.","Extract a range and middle value.","Index zero is invalid.","Check empty arrays before values(end)."),
          S("Separate scripts from functions","function","A function has explicit inputs and outputs with its own workspace; a script runs in the current workspace.","function total = addValues(values)\n  total = sum(values);\nend","The signature names one output and one input.","MATLAB binds values and returns their sum.","Turn repeated analysis into a function.","A workspace-dependent script behaves differently by launch context.","Test empty row and column vectors.")
        ]],
        ["Tables and plotting","Intermediate",[
          S("Select with logical indexing","logical indexing","A logical mask selects array entries whose corresponding condition is true.","x=[2 5 8 3];\nlarge=x(x>4)","x>4 creates a true/false mask; indexing returns matches.","The mask keeps 5 and 8.","Select above-threshold readings.","The mask must align with the indexed dimension.","Test no matches and all matches."),
          S("Represent records with tables","table","A table stores named columns that can have different types and aligned rows.","T=table([10;12],[3.2;4.1],'VariableNames',{'Day','Temp'});\nT.Temp","Semicolon separates rows; dot selects a named variable.","The table stores two observations and returns temperature values.","Summarize data by a named category.","Rows and variable names represent different axes.","Check missing entries and duplicate keys."),
          S("Plot and label measurements","axes","An axes object contains plotted data, limits, labels, and visual settings.","plot(day,temperature,'-o');\nxlabel('Day'); ylabel('Temperature (C)'); grid on","plot pairs each x with y; labels communicate units.","MATLAB draws connected points and names each axis.","Compare two measures without hiding units.","An unlabeled chart is ambiguous.","Test missing points and uneven spacing.")
        ]],
        ["Numerical computing and tests","Advanced",[
          S("Vectorize numerical operations","vectorization","Vectorized expressions apply built-in array operations across elements.","t=0:0.1:1;\ny=sin(2*pi*t);","Colon notation makes sample points and sin applies to each element.","MATLAB creates 11 points and 11 sine values.","Replace a simple loop and compare outputs.","Not every dependency can be vectorized without changing behavior.","Compare floating-point results with a tolerance."),
          S("Solve a system and inspect residuals","residual","A residual measures how closely a computed solution satisfies the equation.","A=[3 1;1 2];\nb=[9;8];\nx=A\\b","Backslash solves the linear system and is preferred over explicitly calculating an inverse.","MATLAB solves for x; A*x can be compared with b.","Report residual and conditioning.","A small residual does not prove the input model is sound.","Test singular and nearly singular matrices."),
          S("Automate checks and results","unit test","A unit test runs a function against an expected behavior in a repeatable suite.","function tests=testAddValues\n tests=functiontests(localfunctions);\nend","The test framework discovers local test functions.","The runner calls the helper and reports a failed expectation.","Test boundaries, errors, and tolerances.","A workspace-dependent test is not reproducible.","Clear state and fix random seeds.")
        ]],
        ["Capstone: validated signal analysis","Professional",[
          S("Capstone: analyze a measured signal","sampling rate","Sampling rate is observations per unit time and determines which frequencies can be represented.","fs=1000;\nt=(0:numel(signal)-1)/fs;\nplot(t,signal)","Sample indices become time values using the documented rate.","Validate input and units, build time values, filter, and plot diagnostics.","Deliver import, validation, analysis, uncertainty notes, and tests.","Do not infer real frequency without acquisition units.","Test missing samples, clipping, noise, and wrong rate.","Capstone","The project combines arrays, numerical reasoning, visualization, and reproducibility."),
          S("Measure numerical stability and performance","conditioning","Conditioning describes how sensitive a problem's solution is to small input changes.","residual=A*x-b;\nnorm(residual)","The norm summarizes residual magnitude, interpreted against scale and sensitivity.","Compute, compare, inspect conditioning, then measure runtime.","Record accuracy and timing before optimizing.","A small residual alone does not validate assumptions.","Use a scaled and ill-conditioned case."),
          S("Package a reproducible MATLAB project","project","A MATLAB project captures source, dependencies, paths, and startup behavior.","matlab.project.createProject('SignalStudy')","Project organization makes file and dependency boundaries explicit.","A reviewer opens the project, resolves documented tools, runs checks, and regenerates figures.","Document license, data rights, toolbox requirements, tests, and outputs.","A project cannot provide a toolbox license.","Verify under the intended environment.")
        ]]
      ]
    },
    {
      id:"lua", name:"Lua", kind:"Programming language", icon:"L", color:"#000080", ext:"lua", docs:"https://www.lua.org/manual/5.4/",
      setup:"Install the Lua 5.4 interpreter or use a host application that embeds Lua. Hosts can expose different libraries and versions. This project does not execute Lua.",
      stages:[
        ["Values and tables","Beginner",[
          S("Declare local variables","local","A local variable is limited to its block; an undeclared assignment may change global state.","local name = 'Lua'\nlocal count = 2\nprint(name, count)","local limits scope; print writes values.","Lua binds both locals, passes them to print, and writes output.","Track a local label and item count.","A typo can accidentally refer to or create a global.","Check an absent table key.","global","A global is visible outside the local block and can create accidental coupling."),
          S("Use tables for records and sequences","table","Tables are Lua's primary structure for sequence, map, record, and mixed data.","local learner = {name='Tao', score=8}\nprint(learner.name)","A named key can use dot syntax when its name is an identifier.","The table stores fields and lookup returns Tao.","Store a record and a list of scores.","The length operator is not reliable for sparse sequences.","Test a missing key and a gap."),
          S("Return values and errors","multiple return","Lua functions can return multiple values; a caller can receive a result and an error separately.","local function divide(a,b)\n if b==0 then return nil,'zero divisor' end\n return a/b\nend\nlocal result, err = divide(8,2)","The guard handles division by zero; the successful call returns one useful result.","The call returns 4 and nil, assigned to result and err.","Return a useful explanation from a failed lookup.","Ignoring a second return value can hide an error.","Test zero and missing keys.")
        ]],
        ["Modules and metatables","Intermediate",[
          S("Expose a module interface","module","A Lua module can return a table of public functions; require loads and caches the result.","local M={}\nfunction M.double(n) return n*2 end\nreturn M","M is the public interface and other locals stay private.","require evaluates the file, caches its returned value, and exposes double.","Separate helpers from a CLI script.","I/O during module loading makes reuse surprising.","Require it twice and from another working directory."),
          S("Control lookup with metatables","metatable","A metatable can customize table behavior such as missing-key lookup through __index.","local defaults={theme='light'}\nlocal settings=setmetatable({}, {__index=defaults})\nprint(settings.theme)","__index handles a missing key by looking in defaults.","The initial lookup misses, then the fallback finds light.","Create a read-only configuration view.","Metamethods can make ordinary lookup surprising.","Distinguish missing from explicit false."),
          S("Resume work with coroutines","coroutine","A coroutine is a resumable function that yields control and continues when resumed.","local worker=coroutine.create(function()\n coroutine.yield('waiting')\n return 'done'\nend)","create constructs a coroutine and yield pauses it.","The first resume returns waiting; the next continues to done.","Yield one item at a time from a producer.","Coroutines are cooperative; a function that never yields can block its host.","Handle resume failure and early return.")
        ]],
        ["Embedding and safety","Advanced",[
          S("Define a host integration boundary","embedding API","An embedded script runs inside a host that decides which libraries and functions it may call.","-- Host provides a limited api table\nlocal result = api.lookup(itemId)","Use a documented host capability rather than assuming unrestricted libraries.","The host creates the Lua state and supplies registered functions.","Document host APIs and errors.","A script assuming os or io access may not work in a restricted host.","Compare plain Lua and target-host capabilities."),
          S("Limit untrusted scripts","capability","A capability is an explicit reference that grants permission to perform an operation.","-- Host supplies only safe functions\n-- Host enforces memory and instruction limits","A comment is policy documentation; quotas must be enforced by the host.","The host exposes limited functions and stops code exceeding resource budgets.","Threat-model plugins that can read files or consume CPU.","Hiding globals is not a complete sandbox.","Test loops, large allocations, and access to sensitive APIs."),
          S("Check behavior with a harness","test harness","A harness provides controlled inputs and asserts expected results and failure behavior.","local value, err = parse_count('bad')\nassert(value == nil and err ~= nil)","The assertion checks both a missing result and an explanation.","Invalid text should return a failure pair or the assertion fails.","Test success, boundaries, and invalid input.","Production validation should not rely only on removable assertions.","Test nil and overflow inputs.")
        ]],
        ["Capstone: plugin configuration system","Professional",[
          S("Capstone: create a narrow plugin API","capability","A capability is an explicit permission represented by a reference passed to a component.","local plugin = {config=safeConfig, log=safeLogger, lookup=readOnlyLookup}","The host gives plugins only needed operations.","The plugin calls a declared function and the host validates, logs, and handles the result.","Build a plugin contract with validation, tests, permission model, and compatibility guide.","Treat scripts and data as untrusted at the host boundary.","Test missing keys, quota exhaustion, API errors, and old versions.","Capstone","The project combines tables, modules, host integration, safety, and releases."),
          S("Measure latency and allocation","hot path","A hot path is work repeated enough to affect system performance.","count calls -> profile host -> optimize measured path","Instrumentation measures frequency and duration; do not guess.","Compare representative workloads and memory growth.","Set per-plugin budgets.","Caching without invalidation can leak stale data.","Test repeated calls and overload."),
          S("Version plugin compatibility","compatibility contract","A compatibility contract documents host APIs, versions, migration, and failure behavior.","plugin.apiVersion = 2\n-- loader checks supported versions","The loader should validate metadata before invoking the plugin.","It rejects unsupported versions or selects a documented adapter.","Write installation, upgrade, rollback, and incident guidance.","Silently accepting unknown versions creates partial failures.","Install and roll back a clean package.")
        ]]
      ]
    },
    {
      id:"perl", name:"Perl", kind:"Programming language", icon:"P", color:"#39457e", ext:"pl", docs:"https://perldoc.perl.org/perlintro",
      setup:"Install Perl from your operating system or a maintained Windows distribution. CPAN provides modules; declare dependencies for each project. This project does not execute Perl.",
      stages:[
        ["Scalars and collections","Beginner",[
          S("Scalars and interpolation","scalar","A scalar stores one string or number and its variable name begins with $.","my $name='Rae';\nmy $count=2;\nprint \"$name has $count lessons\\n\";","my declares lexical scope; double quotes interpolate variables.","The values expand into a line written to standard output.","Print a learner name and lesson count.","A package global makes scope harder to reason about.","Test Unicode and quotes.","sigil","$ denotes scalar, @ array, and % hash variables."),
          S("Arrays and hashes","hash","An array is an ordered list and a hash maps string keys to values.","my @scores=(8,10,9);\nmy %profile=(name=>'Rae',level=>'new');\nprint $profile{name};","@ declares the list; % declares key-value data; braces look up a key.","The name key returns Rae.","Count values and look up optional profile fields.","Scalar and list context can change expression results.","Test absent keys and an empty array."),
          S("Branch and loop over input","foreach","foreach visits each list value and binds it to a loop variable.","for my $score (@scores) {\n if ($score >= 60) { print \"pass\\n\"; }\n}","The lexical score is tested for each value.","Perl visits values and prints for those at least 60.","Count passing values.","String \"0\" is false but may be valid data.","Test 0, \"0\", empty, and undefined values.")
        ]],
        ["References and modules","Intermediate",[
          S("Nest data with references","reference","A reference is a scalar pointing to another value, allowing nested arrays and hashes.","my $user={name=>'Rae', tags=>['new','student']};\nprint $user->{tags}[0];","Arrow dereference selects tags then its first array item.","The lookup returns new.","Represent a list of records as hashes.","Deep nesting becomes hard to maintain without a model.","Test absent field and empty array."),
          S("Parse with regular expressions","capture group","A regex describes a pattern; parentheses capture matched text for later use.","if ($line =~ /^([A-Z]+):\\s*(.*)$/) {\n my ($kind,$message)=($1,$2);\n}","Anchors constrain the line and groups capture the type and message.","The matching branch binds both captured values.","Parse simple log records and reject malformed lines.","A regex is not a substitute for a parser of nested formats.","Test empty messages, tabs, and extra separators."),
          S("Use strictness and modules","strict","use strict and warnings surface undeclared names and suspicious behavior earlier.","use strict;\nuse warnings;\nuse JSON::PP qw(decode_json);","The pragmas enable checks; JSON::PP is a core JSON module.","Perl loads the decoder import before the script uses it.","Create a module with a small public API.","Disabling warnings hides evidence instead of fixing a defect.","Test malformed JSON and an undeclared variable.")
        ]],
        ["Files, tests, and performance","Advanced",[
          S("Read files without a shell","three-argument open","Three-argument open separates handle, mode, and path and does not interpolate the path into a shell command.","open my $fh, '<', $path or die \"Cannot read: $!\";\nwhile (my $line=<$fh>) { chomp $line; }","The path is data; $! carries an OS error.","The file is opened, read line by line, and reports a failure if open fails.","Count records in a large log incrementally.","Shell strings or backticks around filenames risk command injection.","Test unreadable, empty, and long-line files."),
          S("Assert behavior with Test::More","assertion","An assertion compares actual behavior with an expected contract.","use Test::More tests => 2;\nis normalize(' Rae '),'Rae','trims';\nis normalize(''),'','empty';","is compares values and names each behavior.","The helper runs and each result is reported.","Test valid, boundary, and failure paths.","One fixture can encode a mistaken expectation.","Test Unicode and string \"0\"."),
          S("Choose data structures by growth","algorithmic complexity","Complexity estimates how work grows with input size; a hash set often replaces a nested duplicate scan.","my %seen;\nmy @unique = grep { !$seen{$_}++ } @items;","The hash tracks previously seen values and grep preserves first occurrence order.","Each value is checked and recorded once on average.","Compare a nested scan with a hash on growing input.","The faster expected lookup uses additional memory.","Measure realistic data and ordering needs.")
        ]],
        ["Capstone: structured log analyzer","Professional",[
          S("Capstone: build a robust log CLI","data contract","A data contract defines accepted records, output shape, malformed input policy, and resource limits.","read line -> parse -> validate -> aggregate -> emit JSON","Each stage has one role and a defined failure outcome.","Stream records, validate, aggregate, and emit deterministic output.","Build a tested analyzer with strict parsing, Test::More, and operator docs.","Logs are untrusted and may contain secrets.","Test malformed lines, huge files, Unicode, interruption, and deterministic output.","Capstone","The project applies Perl data structures, parsing, security, tests, and delivery."),
          S("Minimize sensitive report data","data minimization","Data minimization keeps only information needed for a stated purpose.","my %public = map { $_ => $record->{$_} } qw(timestamp kind status);","An explicit allowlist avoids copying every source field.","The report carries only chosen public values.","Document sensitive fields and retention.","Masking a display does not remove the original secret.","Search reports, logs, and temporary files."),
          S("Declare and restore dependencies","cpanfile","A cpanfile declares project Perl modules and can support repeatable setup.","requires 'JSON::PP';\n# document supported Perl version","Runtime and test dependencies should be declared rather than assumed globally installed.","CI provisions a clean environment, runs tests, and packages the CLI.","Document versions, license, CI, and release.","Global modules on one machine may be absent elsewhere.","Install and run from a clean environment.")
        ]]
      ]
    },
    {
      id:"haskell", name:"Haskell", kind:"Programming language", icon:"λ", color:"#5e5086", ext:"hs", docs:"https://www.haskell.org/documentation/",
      setup:"Install GHC and Cabal or Stack. GHCi supports interactive exploration; these examples are explanatory and are not executed by the course runner.",
      stages:[
        ["Expressions and types","Beginner",[
          S("Expressions and let bindings","expression","A Haskell expression denotes a value; let names a value without mutable assignment.","main :: IO ()\nmain = do\n  let greeting = \"Hello\"\n  putStrLn greeting","The signature says main is an IO action with no result value. Inside do, let binds the String greeting without an in; keyword, and putStrLn uses that value.","main enters the do block, binds greeting to Hello, then runs putStrLn. The terminal receives Hello followed by a newline.","Name and print a message.","A let binding does not mutate a previous value.","Try empty and Unicode strings."),
          S("Read typed function signatures","type signature","A type signature states a function's input and output; arrows associate to the right.","double :: Int -> Int\ndouble n = n * 2","The function accepts an Int and returns an Int.","Calling double 4 substitutes 4 and evaluates to 8.","Convert hours into minutes.","A type does not prove the business rule is correct.","Test zero and negative input."),
          S("Recursion over lists","list","A list is a homogeneous sequence; [] is empty and : splits or constructs a head and tail.","sumValues [] = 0\nsumValues (x:xs) = x + sumValues xs","The first equation is the base case; the second recurses on the tail.","The function adds each head until the list is empty.","Trace a sum of two items.","A missing base case can fail to terminate.","Test empty, singleton, and longer lists.")
        ]],
        ["Algebraic data and transforms","Intermediate",[
          S("Define explicit result alternatives","data constructor","A data declaration creates named alternatives that can carry different fields.","data Result = Found String | Missing | Failed String","Found and Failed carry text; Missing carries no payload.","Pattern matching later identifies the constructor and its value.","Model file lookup success, absence, and failure.","Maybe alone cannot distinguish failure reasons.","Test a blank successful name."),
          S("Match every case","pattern matching","A case expression selects by value shape and supports exhaustive checking.","describe result = case result of\n Found name -> \"Found: \" ++ name\n Missing -> \"Not found\"\n Failed reason -> reason","Patterns expose each constructor's payload.","The matching constructor determines the returned string.","Add a new result case and update consumers.","A wildcard can hide a newly omitted case.","Test all constructors."),
          S("Transform lists with map and filter","higher-order function","map transforms each item and filter keeps items that satisfy a predicate.","scores :: [Int]\nscores = [50, 60, 80]\n\npassing :: [Int]\npassing = filter (>= 60) scores\n\ndoubled :: [Int]\ndoubled = map (* 2) passing","These top-level module bindings give each value an explicit list type; the operator sections create functions for filtering and mapping.","Load the module: filter keeps [60, 80], then map doubles those values.","Summarize a list with named steps.","Laziness may defer computation until a result is demanded.","Test an empty list.")
        ]],
        ["Effects and typeclasses","Advanced",[
          S("Keep input and output in IO","IO","IO marks actions that can interact with the outside world while pure expressions remain separate.","main :: IO ()\nmain = do\n line <- getLine\n putStrLn (\"Hello, \" ++ line)","do sequences actions; <- binds the read result within the IO action.","The program reads a line, forms a pure string, then prints it.","Parse user input with a pure function.","End-of-file differs from an empty line.","Handle EOF and malformed input."),
          S("Use typeclass constraints","typeclass","A typeclass declares operations supported by a type; instances provide the implementation.","describe :: Show a => a -> String\ndescribe = show","Show a requires type a to have a Show instance.","The selected instance converts a concrete value to text.","Format a custom domain type deliberately.","A generic Show output may not be suitable for users.","Write a domain-specific display function."),
          S("Test general laws with QuickCheck","property test","A property states a rule for many inputs; generated tests search for counterexamples.","prop_reverseTwice xs = reverse (reverse xs) == xs","The property claims reversing twice returns the original list.","QuickCheck generates lists and reports a failing example.","Test round-trip and invariance rules.","A property can be stated incorrectly.","Inspect minimized failures and test boundaries.")
        ]],
        ["Capstone: typed ingestion service","Professional",[
          S("Capstone: parse data with explicit errors","Either","Either e a represents a failure value of type e or a success value of type a.","parseCount :: String -> Either ParseError Int\nparseCount raw = ...","The signature states both failure and success types.","Validate input and return Left for invalid data or Right for a parsed integer.","Build a typed ingestion tool with pure transforms, IO adapters, tests, and docs.","Partial functions such as read are unsafe for malformed input.","Test empty, whitespace, overflow, duplicate, and large records.","Capstone","The project combines type modeling, pure functions, IO boundaries, and package quality."),
          S("Control laziness and space use","strictness","Lazy evaluation delays work until needed; strict operations can prevent chains of pending computations.","foldl' (+) 0 values","The strict fold evaluates each accumulator step more eagerly.","The list is traversed while the running total is updated.","Profile memory on large inputs.","Forcing uneeded values can alter behavior or cost.","Compare memory and time at realistic sizes."),
          S("Build and test with Cabal","Cabal","Cabal describes package metadata, dependencies, build targets, and test suites.","cabal build\ncabal test","Build compiles declared targets; test runs declared suites.","A clean environment resolves dependencies and verifies source.","Document compiler range and input contract.","A GHCi session does not prove packaged build works.","Build from a fresh checkout.")
        ]]
      ]
    },
    {
      id:"elixir", name:"Elixir", kind:"Programming language", icon:"E", color:"#6e4a7e", ext:"ex", docs:"https://elixir-lang.org/getting-started/introduction.html",
      setup:"Install Elixir and Erlang/OTP; Mix manages projects and dependencies. Phoenix is an optional web framework and ecosystem choice. This course does not run Elixir.",
      stages:[
        ["Values and pattern matching","Beginner",[
          S("Bind immutable values","pattern match","Elixir values are immutable; = matches a pattern with a value and binds names.","name = \"Ivo\"\ncount = 2\nIO.puts(\"#{name}: #{count}\")","The first match binds each name; interpolation inserts values.","The runtime matches values and prints a line.","Rebind a count to a new value and compare that with a pinned match.","A name in a pattern may be rebound to a new value; prefix it with ^ when you need to compare against its earlier value.","Test rebinding and pinning with both equal and different values.","match operator","Elixir = is pattern matching rather than ordinary mutable assignment."),
          S("Choose behavior with case","case","case matches a value against clauses and returns the selected expression.","case {:ok, 42} do\n {:ok, value} -> value\n {:error, reason} -> reason\nend","The tuple's tag selects a clause and value binds to 42.","The first pattern matches and the expression returns 42.","Handle success and error tuples.","An unmatched value raises a runtime error.","Test an unexpected tuple."),
          S("Filter data with Enum","Enum","Enum functions transform or filter enumerable values, producing new immutable results.","scores=[70,90,55]\npassing=Enum.filter(scores, fn score -> score >= 60 end)","The anonymous function returns a truth value for each item.","The result contains 70 and 90.","Summarize valid records without changing the source.","Large eager pipelines may allocate intermediate lists.","Test empty input and threshold value.")
        ]],
        ["Functions and Mix","Intermediate",[
          S("Match function clauses and guards","guard","A guard adds a boolean requirement to a function clause.","def classify(n) when is_integer(n) and n in 60..100, do: :pass\ndef classify(n) when is_integer(n) and n in 0..59, do: :review\ndef classify(_), do: :invalid","The integer and range guards accept only scores in the documented domain; the fallback catches non-integers and out-of-range values.","Elixir tests clauses in order: 59 returns :review, 60 and 100 return :pass, and -1, 101, or text reach :invalid.","Handle valid and invalid score ranges.","A broad fallback can hide which domain cases still need explicit handling.","Test 0, 59, 60, 100, -1, 101, and non-integer input."),
          S("Model fields with structs","struct","A struct is a map with a module identity and known fields.","defmodule User do\n defstruct [:id, :name, active: true]\nend\nuser=%User{id: 1, name: \"Sol\"}","defstruct declares fields and a default; the literal creates the struct.","User records id and name and defaults active to true.","Validate external maps before conversion.","A struct does not enforce every business rule.","Test missing ID and unexpected keys."),
          S("Build and test with Mix","Mix","Mix creates projects, resolves dependencies, and runs Elixir tests.","mix new catalog\ncd catalog\nmix test","mix new generates project files; mix test runs ExUnit.","The project compiles and executes declared tests.","Move a helper into a module and test it.","Changes to generated build output disappear.","Run tests from a clean checkout.")
        ]],
        ["OTP and resilience","Advanced",[
          S("Send messages between processes","mailbox","A process mailbox holds messages not yet received by that process.","send(self(), {:event, 3})\nreceive do\n {:event, value} -> value\nend","self identifies this process; receive destructures the tuple.","The message enters the mailbox and matching receive removes it.","Use messages to coordinate workers.","Unmatched messages can accumulate.","Handle timeout and unexpected messages."),
          S("Supervise workers","supervisor","A supervisor starts children and applies restart policy when a child exits.","children=[{CatalogWorker, name: CatalogWorker}]\nSupervisor.start_link(children, strategy: :one_for_one)","one_for_one restarts a failed child independently.","The supervisor starts, monitors, and restarts the worker as configured.","Choose ownership and restart limits.","Restarting a permanently failing worker can loop.","Simulate repeated crashes."),
          S("Limit concurrency and backpressure","backpressure","Backpressure limits accepted work to what the system and its dependencies can process.","Task.async_stream(items, &process/1, max_concurrency: 8, timeout: 5000)","Concurrency and timeout bound active task work.","The stream starts a limited number of workers and starts more as slots free.","Set queue, concurrency, and timeout limits.","Unbounded task creation can overwhelm memory or services.","Test slow dependencies and overload.")
        ]],
        ["Capstone: supervised event service","Professional",[
          S("Capstone: process events with OTP","GenServer","GenServer is an OTP behavior for synchronous calls, asynchronous casts, and state transitions.","def handle_call(:count, _from, state) do\n {:reply, length(state.events), state}\nend","The callback returns a reply and next state.","The process reads its state, responds, and remains available.","Build a supervised event processor with validation, replay, tests, and release notes.","Do not perform slow network calls inside a state-owning callback.","Test order, retries, restarts, duplicates, and overload.","Capstone","This project applies immutable data, processes, supervision, testing, and operations."),
          S("Observe failures with telemetry","telemetry","Telemetry emits measurements and low-risk context for metrics and tracing.",":telemetry.execute([:catalog,:processed], %{count: 1}, %{status: :ok})","Measurements carry numbers; metadata gives context without sensitive payloads.","Observers receive the event and update metrics.","Define queue, error, restart, and latency signals.","Logging full user records can leak private data.","Simulate an outage and verify alerts."),
          S("Build an OTP release","release","An OTP release packages an application and runtime dependencies for deployment.","mix release\n_build/prod/rel/catalog/bin/catalog start","The release builds production output and a startup command.","The deployment starts the application and its supervision tree.","Document config, health checks, scaling, upgrade, and rollback.","Restarting a process does not repair corrupt external state.","Test startup and graceful shutdown.")
        ]]
      ]
    },
    {
      id:"fsharp", name:"F#", kind:"Programming language", icon:"F#", color:"#378bba", ext:"fs", docs:"https://learn.microsoft.com/en-us/dotnet/fsharp/language-reference/",
      setup:"Install the .NET SDK and create a project with dotnet new console --language F# or an F# template. F# targets .NET but has its own syntax and idioms. This project does not execute F#.",
      stages:[
        ["Values and functions","Beginner",[
          S("Bind immutable values","let binding","F# let binds a name to an expression; values are immutable unless declared mutable.","let course = \"F#\"\nlet count = 3\nprintfn \"%s: %d\" course count","The compiler infers string and int; placeholders have checked types.","printfn formats the two values and writes a line.","Format a course and lesson count.","Mismatched format types are caught by F# typed formatting.","Test zero count."),
          S("Write typed functions","function","F# functions are expressions and their types are often inferred from usage.","let double value = value * 2\nlet result = double 4","The function receives a value and returns multiplication.","The result evaluates to 8.","Convert minutes to seconds.","Public API types may need annotations for clarity.","Test zero and large input."),
          S("Branch with match","match expression","A match expression chooses behavior by pattern and returns the selected result.","let label = match score with\n | 90..100 -> \"high\"\n | 0..89 -> \"review\"\n | _ -> \"invalid\"","Ranges and wildcard define covered cases.","F# evaluates the matching clause and binds its string.","Classify values and handle out-of-range data.","A broad wildcard may hide a missing domain case.","Test each endpoint.")
        ]],
        ["Records and unions","Intermediate",[
          S("Define records and discriminated unions","discriminated union","A record groups fields; a discriminated union models one of several named cases.","type User={Id:int;Name:string}\ntype Status=Pending|Ready of User|Failed of string","Ready carries a User and Failed carries a reason.","A match reveals which state and payload is present.","Model a job lifecycle.","Flags can encode contradictory states.","Represent successful empty separately."),
          S("Transform lists with pipelines","pipeline","The |> operator passes a value into the next function, making transformation order visible.","let scores = [50; 60; 80]\nlet passing = scores |> List.filter (fun n -> n >= 60)\nlet doubled = passing |> List.map (fun n -> n * 2)\nlet lazyDoubled = scores |> Seq.filter (fun n -> n >= 60) |> Seq.map (fun n -> n * 2)\nlet observed = lazyDoubled |> Seq.toList","List.filter and List.map eagerly create lists; Seq.filter and Seq.map defer work until Seq.toList enumerates the sequence.","passing is [60; 80] and doubled is [120; 160]. The sequence computes the same values when observed is materialized; scores is unchanged.","Summarize without mutating input and compare eager List operations with lazy Seq operations.","Long pipelines can obscure repeated traversals.","Check empty and boundary values."),
          S("Represent optional values","option","Option is Some value or None and models missing data without ordinary nulls.","let found = users |> List.tryFind(fun u -> u.Id = id)","tryFind returns Some when matched, otherwise None.","The caller can match either result.","Handle lookup absence explicitly.","Ignoring None causes later failures.","Test empty list and duplicates.")
        ]],
        ["Async and .NET testing","Advanced",[
          S("Compose task computations","task","A task computation expression sequences asynchronous work and propagates failure and cancellation.","let load id = task {\n let! user = api.GetUserAsync(id)\n return user\n}","let! awaits within the computation; return provides the task result.","The request suspends, resumes with a user, and returns it.","Fetch two independent services concurrently.","Sequential awaits add unnecessary latency.","Test timeout and cancellation."),
          S("Use adapters at system boundaries","adapter","An adapter translates between a domain interface and framework, network, or storage details.","type Repository={Find:int -> Task<User option>}","The function record declares the needed dependency without exposing HTTP.","The use case calls an adapter; the concrete implementation parses external responses.","Inject a fake repository for tests.","Constructing HttpClient in domain logic couples behavior to infrastructure.","Test malformed payload and not found."),
          S("Check behavior with tests","Expecto","Expecto is a .NET test framework for F# functions and packages.","testCase \"zero\" <| fun _ -> Expect.equal (double 0) 0 \"zero stays zero\"","The case names an expectation and compares actual with expected.","The runner invokes the function and reports mismatch.","Test boundaries and error cases.","One example does not cover general properties.","Use generated cases and stable seeds.")
        ]],
        ["Capstone: typed data service","Professional",[
          S("Capstone: process data with explicit results","result type","A result type models success and known failure cases so callers handle them deliberately.","type Result<'T> = Ok of 'T | NotFound | Invalid of string | Unavailable","The generic success case carries a value; failures are explicit alternatives.","Parse, validate, call an adapter, then map the result to a response.","Build an F# service or CLI with async adapters, domain types, and tests.","Do not expose secrets or raw exception details in the API.","Test missing, invalid, timeout, cancellation, duplicate requests.","Capstone","The project combines F# types, tasks, adapters, tests, and .NET deployment."),
          S("Profile allocation and tail latency","tail latency","Tail latency measures the slower end of response times, often through p95 or p99 values.","dotnet-counters monitor --process-id <pid>","Counters expose runtime measurements; use real workloads.","Record baseline and compare p50, p99, memory, and throughput.","Set latency and memory objectives.","A throughput microbenchmark omits slow outliers.","Test dependency delays."),
          S("Publish a .NET artifact","dotnet publish","dotnet publish creates deployment output for a target framework and runtime.","dotnet test\ndotnet publish -c Release","Tests precede a release publish; target framework must match deployment.","CI restores, compiles, tests, and packages.","Document config, secrets, health checks, and rollback.","Native dependencies may be absent from the target.","Run artifact in a clean target.")
        ]]
      ]
    },
    {
      id:"objectivec", name:"Objective-C", kind:"Programming language", icon:"◎", color:"#438eff", ext:"m", docs:"https://developer.apple.com/documentation/objectivec",
      setup:"Objective-C commonly uses Clang, Foundation, and Xcode on macOS. Apple SDKs and signing require the relevant Apple toolchain. These lessons are walkthroughs only.",
      stages:[
        ["Messages and objects","Beginner",[
          S("Send messages to objects","message expression","Objective-C invokes an object method by sending a message in square brackets.","NSString *name = @\"Jo\";\nNSLog(@\"Hello, %@\", name);","NSString * is an object pointer; @ starts an Objective-C string literal.","The format marker %@ prints the object value.","Declare a string and read its length.","A method message and a C function call use different syntax.","Check nil and empty strings.","selector","A selector names a method; an implementation is code that responds to it."),
          S("Declare classes and properties","property","A property declares accessor-backed object or scalar state.","@interface Learner : NSObject\n@property (nonatomic, copy) NSString *name;\n@end","The interface declares a class; copy avoids retaining a caller's mutable string unchanged.","The compiler synthesizes accessors for the property.","Create a model with identifier and display name.","An assign object property can dangle under manual memory management.","Mutate the source string after assignment."),
          S("Handle nil explicitly","nil","nil is a null object pointer; sending it a message commonly returns a zero-like value, but required data still needs validation.","Learner *learner = nil;\nNSString *name = [learner name];","The receiver may be absent and the getter result is nil.","The message does not call a real object implementation.","Add a deliberate fallback for an optional object.","Nil messaging can hide missing required state.","Test required and optional fields separately.")
        ]],
        ["Memory and protocols","Intermediate",[
          S("Understand ARC ownership","ARC","Automatic Reference Counting inserts retain/release operations; weak references do not keep their targets alive.","__weak id<Listener> delegate;\nself.delegate = controller;","weak can break an owner-delegate strong cycle.","ARC releases objects after their final strong reference disappears.","Review a callback ownership graph.","ARC does not collect retain cycles.","Test deallocation while a callback is pending."),
          S("Use Foundation collections and generics","lightweight generics","Lightweight generics document expected collection element types for compiler checking.","NSArray<NSString *> *names = @[@\"Ari\", @\"Bo\"];\nNSString * _Nullable first = names.firstObject;\nif (first != nil) {\n  NSLog(@\"First name: %@\", first);\n} else {\n  NSLog(@\"No names\");\n}","The annotation narrows the declared element type, while _Nullable records that firstObject may return nil; the branch handles both outcomes.","A nonempty array logs Ari. An empty array makes first nil and logs No names instead of silently using an absent value.","Filter an external collection only after validating data and handle an empty collection explicitly.","Compile-time generics do not validate serialized input at runtime.","Handle empty and untyped external arrays."),
          S("Define protocol contracts","protocol","A protocol declares behavior that multiple classes can implement.","@protocol Store <NSObject>\n- (nullable NSString *)stringForKey:(NSString *)key;\n@end","The method returns a nullable value and accepts a required key.","A consumer can message any Store conformer.","Use a fake Store to test a consumer.","Unclear nullability produces ambiguous callers.","Test missing key and error behavior.")
        ]],
        ["Runtime and tests","Advanced",[
          S("Understand runtime dispatch","dynamic dispatch","Objective-C chooses an implementation at runtime based on receiver class and selector.","SEL action = @selector(refresh);\nif ([controller respondsToSelector:action]) { [controller performSelector:action]; }","SEL names a method; a capability check precedes a dynamic call.","The runtime finds and invokes an implementation if present.","Prefer a protocol for stable required behavior.","performSelector loses compile-time checking.","Test an absent optional selector."),
          S("Schedule work on dispatch queues","serial queue","A serial dispatch queue executes submitted blocks one at a time and can protect state ordering.","dispatch_queue_t q=dispatch_queue_create(\"cache\", DISPATCH_QUEUE_SERIAL);\ndispatch_async(q, ^{ [self refreshCache]; });","The queue orders work; the block captures self and affects its lifetime.","The block runs after earlier work on q.","Move file work off the main queue.","Blocking the main queue freezes interface updates.","Test cancellation and owner deallocation."),
          S("Test with a fake dependency","test double","A fake implements a protocol with controlled output, isolating a consumer from real storage.","@interface FakeStore : NSObject <Store>\n@property NSString *result;\n@end","The fake satisfies the same interface with predictable state.","A test injects the fake, invokes the consumer, and checks output.","Cover nil, failure, and ownership.","A simulator-only test misses other OS versions.","Run unit and focused integration tests.")
        ]],
        ["Capstone: Foundation library","Professional",[
          S("Capstone: design a safe data library","nullability","Nullability annotations communicate whether pointers can be nil to Objective-C and Swift callers.","NS_ASSUME_NONNULL_BEGIN\n- (nullable Item *)itemForID:(NSString *)identifier;\nNS_ASSUME_NONNULL_END","Most pointers are nonnull inside the region; this result is explicitly nullable.","The caller passes a required ID and handles either item or nil.","Build a Foundation library with protocols, ownership rules, tests, and Swift interoperability notes.","Validate external strings and avoid exposing mutable internals.","Test nil boundaries, Unicode, concurrency, and deallocation.","Capstone","This project integrates Objective-C messages, ARC, public APIs, testing, and Apple tooling."),
          S("Audit ownership and privacy","retain cycle","A retain cycle exists when objects strongly retain one another, preventing reference counts from reaching zero.","Owner -> strong child\nChild -> weak owner","Weak links suit callbacks that should not own the parent.","Trace strong references from roots and break cycles intentionally.","Review file access, URLs, logging, and data retention.","ARC cannot infer the intended ownership graph.","Test cancellation and deallocation."),
          S("Build and release with Xcode","framework target","An Xcode target defines source, resources, settings, and output for apps, frameworks, or tests.","xcodebuild -scheme Library build","Scheme and destination select a build configuration; SDK support depends on installed Xcode.","CI compiles against the declared Apple SDK and creates an artifact.","Document toolchain, SDK, signing, privacy, tests, and rollback.","Apple SDK integration is unavailable on all platforms.","Build on supported macOS CI and test the binary interface.")
        ]]
      ]
    }
  ];

  // Deep-review notes for the first three lessons in each added language track.
  // Each note is authored for the syntax and execution model of that language;
  // these do not imply that the local runner supports the language.
  const depthNotes = {
    html: [
      {
        mentalModel:"Think of an HTML element as a labeled node in a document tree. The tags mark where that node starts and ends; attributes are named facts attached to it.",
        behavior:"The browser parses start tags into nodes and text between them into text nodes. An img is a void element, so it has no closing tag. Its src is resolved as a URL and may trigger a network request; alt supplies the image's text alternative, not a caption drawn over it.",
        useTradeoff:"Meaningful elements let browsers, search tools, and assistive technology interpret content. Choose an element for its meaning; CSS can change its appearance. A generic div is useful when no semantic element fits, but it does not describe the content by itself.",
        walkthrough:["Input: the paragraph contains the text Hello, learner!; the image has src badge.png and alt Course badge.","The parser creates a paragraph node with a text child, then an image node with two attributes. The browser resolves badge.png relative to the document URL.","Output: a paragraph and an image if the resource loads; if it fails, the alternative text remains available to users and tools."],
        misconception:"A tag is only one piece of markup; the element is the node and its content in the parsed document. HTML describes structure and meaning rather than exact pixel layout.",
        boundary:"Write alternative text for the information an image contributes, not its filename. Use alt=\"\" for a purely decorative image. Never splice untrusted text into HTML markup; treat it as text and escape it for the output context.",
        connection:"The next two lessons use the same tree to add document metadata, headings, and lists. The field-guide capstone later checks semantics and accessible alternatives across a whole page.",
        requirements:["Add one h1, one paragraph, and one informative img with a useful alt value.","Use a relative src and include a short visible caption only if the image needs extra context."],
        hints:["Ask what information a person would miss if the image did not load.","Open the page in a browser and inspect the accessibility tree or disable images."],
        checks:["The page contains a paragraph node and image node with the intended text and attributes.","With a missing image resource, its useful alternative remains available; decorative images have empty alt text."]
      },
      {
        mentalModel:"A document has an outer envelope and two rooms: head holds metadata about the page, while body holds the content people read and use.",
        behavior:"The parser reads the doctype before the root and selects standards mode. It then builds the html tree; metadata such as charset and title is processed from head, while visible elements are built under body. lang describes the primary language of the document text.",
        useTradeoff:"A valid skeleton gives browsers consistent parsing and gives tabs, assistive technology, and search previews useful context. Metadata is concise and global; page-specific facts belong in content. A doctype is a mode declaration, not visible text.",
        walkthrough:["Input: a UTF-8 document declares English, a title, and an h1.","The browser sees the doctype, creates html, reads lang and charset, then records the title before parsing body.","Output: the tab is titled Study notes; the page body shows Study notes as its main heading. Accented characters decode using UTF-8."],
        misconception:"The title in head is not the same thing as a visible h1 in body. A doctype is not an opening element and does not itself create content.",
        boundary:"Use a truthful lang value when a page's primary language changes; mark smaller passages in another language when useful. Missing or incorrect encoding can corrupt non-ASCII text. A browser may repair malformed structure, but repair is not proof the source is sound.",
        connection:"Elements and attributes from lesson 1 form this skeleton; lesson 3 adds a useful content outline inside body. The later semantic-document and field-guide work uses the same separation to make pages navigable.",
        requirements:["Create the complete document skeleton with doctype, html lang, charset, title, body, and one h1.","Use a title that still makes sense in a browser tab or bookmark."],
        hints:["Keep metadata in head and visible content in body.","Use a character such as é to check that the file and declared encoding agree."],
        checks:["The browser renders one visible h1 and shows the expected tab title.","The document tree has one html root and the correct language metadata."]
      },
      {
        mentalModel:"Headings are signposts in an outline; lists tell a reader whether items are a sequence or simply members of a group.",
        behavior:"Heading elements create labeled sections in the accessibility and document structure. ol communicates ordered steps and li creates each item. Their default sizes and markers are presentation defaults that CSS can change without changing the meaning.",
        useTradeoff:"Use headings to expose the structure a reader can navigate. Use ol when changing order would change meaning, and ul when it would not. Do not choose a heading level only to get a font size; a paragraph plus CSS may be a better visual choice.",
        walkthrough:["Input: h1 names the field guide; h2 names Pack a bag; an ol contains two li items.","The browser nests the h2 section under the guide and preserves the two steps in order.","Output: a navigable outline with one main heading and a numbered procedure: check weather, then bring water."],
        misconception:"A heading level is not a styling scale. Lists are not merely indentation; the list type conveys whether sequence matters.",
        boundary:"Keep heading levels logically nested, usually without skipping levels. An empty list item or a list used only to create spacing can make navigation noisy. Very long outlines benefit from concise, descriptive headings.",
        connection:"The document skeleton from lesson 2 gives headings their place. Later landmarks and accessible forms use headings to label regions; the field-guide project combines sections, navigation, and procedures.",
        requirements:["Write a guide with one h1, at least two h2 sections, and an ordered list of three real steps.","Add a separate unordered list for items whose order does not matter."],
        hints:["Read only the headings aloud: they should summarize the page in order.","Ask whether swapping two list items changes the meaning before choosing ol or ul."],
        checks:["A screen-reader heading list communicates the page outline without relying on font size.","The procedure is numbered and the membership list is not presented as a required sequence."]
      }
    ],
    css: [
      {
        mentalModel:"A selector is a question asked of every relevant element: which nodes should receive these style instructions? A declaration pairs one property with the value to compute for matching nodes.",
        behavior:"The browser parses a rule, matches its selector against the document tree, resolves applicable declarations through the cascade, computes values, and paints the result. A class selector beginning with a dot matches elements whose class list contains that name.",
        useTradeoff:"A class lets many elements share a reusable presentation rule. Prefer a class for a component's look over a long structural selector when markup may change. Broad selectors are convenient but can create unintended matches as a page grows.",
        walkthrough:["Input: an element has class=\"notice\"; the rule asks for class notice.","The selector matches. The browser computes navy text and padding of 1rem, based on the computed font size of the root html element. For padding, 1em would instead use the notice element's computed font size.","Output: the matching notice is padded and colored. An element without that class receives neither declaration from this rule."],
        misconception:"A CSS rule does not directly modify HTML source. The browser computes style for matched elements, and another rule may later affect the same property.",
        boundary:"A selector that matches nothing is valid but has no visible effect. A missing brace can cause following text to be parsed unexpectedly. Check text/background contrast and avoid huge universal rules on frequently changing pages unless measurements justify them.",
        connection:"Lesson 2 explains what happens when multiple matching rules set the same property. Lesson 3 explains the dimensions the matched declarations affect; later Flexbox and Grid lessons position whole components.",
        requirements:["Add a .notice rule with readable foreground and background colors, padding, and a border.","Apply the class to one notice and leave a neighboring paragraph unstyled by that class."],
        hints:["Inspect the element's class attribute, then compare it with the selector spelling.","Use browser developer tools to see matched and overridden declarations."],
        checks:["Only the element with the notice class receives the class-specific styles.","Text remains readable in normal and high-contrast settings, and no unrelated selector is required."]
      },
      {
        mentalModel:"The cascade is a decision process for choosing one computed value when several valid rules match the same element and property.",
        behavior:"The browser first filters declarations by applicability and cascade priority, including origin, importance, and cascade layers. Within the relevant priority, specificity and then source order help decide the winner. In this example, when both rules are in the same origin/layer and neither is important, main .card is more specific than .card.",
        useTradeoff:"Specificity helps localize deliberate exceptions, but accumulating increasingly specific selectors makes future changes harder. Prefer removing a stale rule or using clear component classes over escalating with !important; layers can organize large systems when their priority order is planned.",
        walkthrough:["Input: a card inside main matches both selectors; both set color.","Assuming equal origin, importance, and layer, the browser compares specificity. main .card has a type selector plus a class, so it outranks the single class regardless of which appears first.","Output: the card computes to #064. If both selectors had equal specificity and priority, the later declaration would win."],
        misconception:"Source order is not the only rule and specificity is not the whole cascade. An important declaration or a different layer/origin can change the result before selector specificity is considered.",
        boundary:"Test the actual computed style when stylesheets, inline styles, layers, or user preferences are involved. Avoid important declarations as a routine fix; use them only when a deliberate priority override is required and documented.",
        connection:"Lesson 1 introduces matching; this lesson explains how matched instructions compete. Lesson 3 applies final values to box dimensions, while later custom properties and responsive rules add controlled overrides.",
        requirements:["Make a card inside main use the intended color when both rules match.","Then simplify the selectors so a later developer can override the component without adding a more specific chain."],
        hints:["Compare origin/importance/layer before counting selector components.","Use the Computed panel to identify the winning declaration and its source."],
        checks:["Explain why the winner applies under equal cascade priority.","The final solution does not rely on an unexplained !important declaration."]
      },
      {
        mentalModel:"An element's box has content inside padding, then a border, then margin outside. box-sizing decides what a declared width measures.",
        behavior:"With content-box, width measures only content and padding/border are added outside it. With border-box, the declared width includes content, padding, and border; margin still sits outside. The browser computes the remaining content width after internal space is accounted for.",
        useTradeoff:"border-box makes component sizing easier to reason about and is common in resets. Fixed widths can align a deliberate layout but may fail on small screens or long translations; max-width and flexible tracks often fit content better.",
        walkthrough:["Input: .panel declares width 20rem, padding 1rem on each side, and a 1px border.","The universal rule makes the outer border box 20rem wide. The browser subtracts two rems of padding and two border pixels to find content width.","Output: the panel's border-to-border width stays 20rem; its outside margin is not part of that measurement."],
        misconception:"border-box does not include margin. A declared width also does not guarantee content fits; words, flex/grid minimums, and intrinsic media can still cause overflow.",
        boundary:"Long URLs and unbreakable tokens may overflow a narrow card. In production, resets often include ::before and ::after in box-sizing too. Avoid fixed heights for text that can wrap or grow.",
        connection:"The selector and cascade from lessons 1-2 determine which box-sizing and dimensions apply. Later Flexbox, Grid, and responsive lessons distribute these boxes across changing viewport sizes; the field-guide project checks them on phones.",
        requirements:["Build two cards with equal border-to-border width and consistent padding.","Make the cards shrink on a narrow viewport without hiding long content."],
        hints:["Measure the border box in devtools instead of guessing from the content width.","Try min-width: 0 on a grid/flex child if intrinsic content forces overflow."],
        checks:["Both cards have the same measured outer width at the desktop size.","At a narrow viewport, text remains reachable and the layout has no horizontal page overflow."]
      }
    ],
    bash: [
      {
        mentalModel:"A shell command is a program name plus an ordered list of arguments. Quotes tell Bash which characters are literal and which should be expanded before the program receives them.",
        behavior:"Bash parses the command, removes syntactic quotes, performs expansions and word splitting where allowed, then calls printf with one format argument and one value argument. Single quotes preserve spaces and wildcard characters literally.",
        useTradeoff:"printf gives predictable formatting and avoids some echo portability surprises. Single quotes are best for fixed text; double quotes are useful when variables should expand. Never use eval to solve quoting problems: it reparses data as shell code.",
        walkthrough:["Input: printf '%s\\n' 'two words'. The first argument is the format; the second quoted word is data.","Bash removes the quote marks without splitting the two-word argument. printf replaces %s with the data and \\n with a newline.","Output: one line containing two words, even though the value contains a space."],
        misconception:"Quote marks usually group or protect text; they are not passed as literal characters. Unquoted spaces split words, and unquoted wildcard characters may expand to filenames.",
        boundary:"An empty quoted string is still an argument; an unquoted empty expansion can disappear. If user-controlled text is sent to a shell, preserve it as a quoted argument and avoid constructing command strings; prefer direct argument APIs in programs.",
        connection:"Lesson 2 adds parameter expansion while preserving a value as one argument. Lesson 3 uses paths, where spaces and leading dashes make quoting especially important; later scripts should check exit status and failures.",
        requirements:["Print a path-like value containing spaces as exactly one line.","Also print a literal asterisk without expanding it to matching filenames."],
        hints:["Use printf with a fixed format string and pass data as a separate argument.","Compare single quotes with double quotes only where variable expansion is intended."],
        checks:["The output contains the full spaced value on one line.","The literal wildcard remains an asterisk and is not expanded by the shell."]
      },
      {
        mentalModel:"A Bash variable is a named text value. Expansion substitutes that value into a command; quoting around the expansion keeps the result together as one argument.",
        behavior:"The assignment name=value is parsed without spaces around the equals sign. In double quotes, $name expands; the quotes prevent word splitting and pathname expansion on the resulting text. Bash variables are not declared with a fixed static type.",
        useTradeoff:"Use a local variable to name a value once and quote it whenever it represents one path or argument. Environment variables are useful for configuration passed to child processes, but secrets in environment values can leak through diagnostics or process inspection.",
        walkthrough:["Input: name is assigned Ada Lovelace; the printf format contains one %s placeholder.","Bash expands \"$name\" to Ada Lovelace while retaining it as one argument. printf substitutes the complete string and a newline.","Output: Hello, Ada Lovelace. If the value were empty, printf would still receive an empty string argument."],
        misconception:"Quotes do not disable expansion in double-quoted text, but single quotes do. Assigning a value does not automatically export it to child processes.",
        boundary:"An unset parameter and an empty parameter may both look blank; ${name:?message} can reject a missing required value. Use parameter expansion carefully with untrusted paths, and do not log credentials just because they are convenient variables.",
        connection:"Lesson 1's quoting rules explain why \"$name\" is safe as one argument. Lesson 3 applies that rule to directory paths; later automation adds functions, conditionals, and explicit exit-status handling.",
        requirements:["Store a directory path that contains spaces, then print it and pass it to a command as one argument.","Handle the case where the value is unset or empty with a useful message."],
        hints:["Quote every variable expansion that is meant to be one word.","Use printf '%s\\n' rather than embedding the value into a command string."],
        checks:["A path with spaces is not split into separate arguments.","An unset input produces a deliberate message or nonzero outcome rather than acting on an unintended path."]
      },
      {
        mentalModel:"The working directory is the reference point for relative paths. It is state held by the current shell process, so changing it changes what later relative names mean.",
        behavior:"pwd reports the current directory. cd changes the shell's directory; then PWD reflects the new location. A relative path is resolved from that location, while an absolute path starts at the filesystem root. Quoting prevents a path with spaces from becoming multiple arguments.",
        useTradeoff:"Relative paths make a project portable when scripts deliberately choose a project root. Absolute paths can be clearer for a fixed machine location but reduce portability. A script should not assume it starts in the directory a human expected.",
        walkthrough:["Input: the shell is in an arbitrary directory and HOME points to the user's home directory.","pwd displays the starting location. cd \"$HOME/project\" resolves the quoted path and changes this shell's directory.","Output: PWD names the project directory. If it does not exist, cd fails and the shell remains in its previous directory."],
        misconception:"A relative path is not relative to the script file automatically; it is relative to the process working directory unless code explicitly changes that. A child script changing directory does not change its parent's directory.",
        boundary:"Check cd's exit status before processing files, and avoid destructive commands based on an unchecked empty variable. Symlinks and permissions can make a syntactically valid path resolve somewhere unexpected.",
        connection:"Quoting from lesson 1 and expansion from lesson 2 are both required for safe paths. The later Bash file-processing and deployment work should set a known project root and validate inputs before acting.",
        requirements:["Print the starting directory, move to a chosen project directory, and report the final absolute path.","Before processing a relative input file, verify it exists and stop with a clear error if it does not."],
        hints:["Quote \"$HOME/project\" and use test -f for a required regular file.","Keep the working-directory change in the same shell that performs the later operation."],
        checks:["A directory name with spaces works.","A missing target or input file causes a clear failure and no unrelated file operation."]
      }
    ],
    powershell: [
      {
        mentalModel:"A PowerShell pipeline passes .NET objects from one command to the next, not just lines of text. A cmdlet is a command designed around PowerShell's object and parameter model.",
        behavior:"Get-Process emits process objects. The pipeline passes each object to Select-Object, which returns up to two selected objects. Formatting is normally applied for display at the end, so properties remain available to later commands before then.",
        useTradeoff:"Object pipelines make filtering and reporting structured data easier than parsing formatted text. Get-Help and Get-Command reduce guesswork; commands can vary by platform and module, so check the installed version and command metadata.",
        walkthrough:["Input: Get-Process asks the operating system for process records.","The pipeline sends those objects to Select-Object -First 2, which limits the stream to two records without converting them to text first.","Output: two process objects are formatted for the console. Which two appear is not a stable ordering guarantee."],
        misconception:"The console's columns are a display view, not the original data. A pipeline stage can inspect properties even when the default display hides them.",
        boundary:"Process lists are snapshots and may change between commands. Avoid assuming a process name is unique or that a command exists identically on every OS. Do not turn formatted output back into data by scraping it when objects are available.",
        connection:"Lesson 2 creates values that can be interpolated into messages. Lesson 3 filters and selects object properties; later PowerShell work uses the same pipeline for file reports and safe administrative automation.",
        requirements:["Discover a command that lists files, then inspect the object properties it returns.","Select two useful properties without parsing the formatted console table."],
        hints:["Use Get-Command to discover and Get-Help to inspect syntax.","Pipe a real object to Get-Member to see its properties and methods."],
        checks:["The output remains objects until the final display step.","The selected properties are available individually and the command works with the installed provider/platform."]
      },
      {
        mentalModel:"A variable name refers to a value. In an expandable string, PowerShell replaces a variable reference with its current value; in a literal string it leaves the characters alone.",
        behavior:"$name assigns a value. Double-quoted strings expand variables and subexpressions before producing a string; single-quoted strings produce their contents literally. PowerShell tracks object types, so a count can remain numeric until string interpolation turns it into text.",
        useTradeoff:"Use double quotes for messages that include values and single quotes for fixed text. String interpolation is readable, but for structured output keep values as object properties instead of flattening them prematurely.",
        walkthrough:["Input: $name receives Mira; a double-quoted string contains the token $name.","PowerShell evaluates the expandable string and substitutes Mira. The result is a single string object.","Output: Hello, Mira. A single-quoted 'Hello, $name' would instead contain the literal dollar sign and name."],
        misconception:"PowerShell variable names are case-insensitive by default, and quotes are not interchangeable: single quotes suppress interpolation. Variables hold objects, not only strings.",
        boundary:"A variable name followed immediately by a colon or other identifier characters may need braces, such as ${name}. Null and empty values can produce similar-looking output; check them explicitly before building paths or commands. Never use Invoke-Expression on learner or user text.",
        connection:"The object lesson before this one explains why values need not be flattened to text. Lesson 3 filters these values by properties; later scripts should preserve objects until the final report or file output.",
        requirements:["Create a learner name and numeric item count, then build a readable message.","Also show the literal text $name without expanding it."],
        hints:["Use double quotes for the expanded form and single quotes for the literal form.","Use braces if a variable is immediately followed by characters that could be part of its name."],
        checks:["The expanded message contains the chosen values.","The literal example preserves $name exactly, and the count remains numeric before formatting."]
      },
      {
        mentalModel:"Where-Object asks a yes-or-no question about each object; Select-Object shapes which properties remain in the output.",
        behavior:"Get-ChildItem -File emits file objects and excludes directories before filtering. Where-Object evaluates its condition for each file and passes matching objects onward. Select-Object then creates a smaller view containing Name and Length. A directory therefore cannot be mistaken for a zero-length file.",
        useTradeoff:"Filtering in the pipeline is clear and works across providers, but Where-Object usually filters after data has been returned. For large file sets, a provider's native filters and -File option can reduce work earlier when supported.",
        walkthrough:["Input: Get-ChildItem -File emits file entries from the current directory and excludes directories.","Where-Object tests each file's Length against zero; matching file objects flow on. Select-Object retains only Name and Length.","Output: a compact stream of nonempty files with structured Name and Length properties."],
        misconception:"Select-Object does not sort or filter unless asked; Where-Object does not choose which fields are displayed. The shorthand condition still operates on objects, not text columns.",
        boundary:"Empty folders, access-denied entries, and provider-specific objects need deliberate handling. Length comparisons are numeric; string output from a formatted table is not a safe substitute. Avoid running broad recursive listings on untrusted paths without limits.",
        connection:"Lesson 1 introduced object pipelines and lesson 2 variable values. The next stage uses these operations for file reporting and eventually for scripts with validation, error handling, and tests.",
        requirements:["List regular files larger than a chosen size and emit only name and length.","Handle an empty directory and do not include directories in the report."],
        hints:["Start with Get-ChildItem -File, then filter Length.","Use Where-Object before Select-Object so the original Length property is still present."],
        checks:["Every reported item is a file and satisfies the numeric size threshold.","An empty directory returns an empty result without an error or fabricated row."]
      }
    ],
    kotlin: [
      {
        mentalModel:"val makes a name-to-value binding stable; var lets that name be rebound. This is a rule about the binding, not a promise that an object behind the name can never change.",
        behavior:"The Kotlin compiler infers String for name and Int for visits. visits += 1 computes a new Int and assigns it back because visits is var. Reassigning name would be a compile-time error because it is val.",
        useTradeoff:"Prefer val because fewer changing bindings make code easier to trace and safer to share. Use var when a local value genuinely advances through steps. A val that points to a mutable collection still permits changes to that collection's contents.",
        walkthrough:["Input: name is bound to Nia and visits to integer 1.","The increment reads 1, adds 1, and stores the new Int 2 in visits. The String binding remains unchanged.","Output: name still denotes Nia and visits denotes 2; attempting visits = \"two\" fails type checking."],
        misconception:"val does not make every referenced object deeply immutable. It prevents reassignment of that variable; the object's own API determines whether its state may change.",
        boundary:"Kotlin Int arithmetic is bounded and overflow wraps according to JVM integer behavior; do not use it for unbounded counters or money without choosing a suitable representation. Nullability is also part of a Kotlin type and should be introduced explicitly in later code.",
        connection:"Lesson 2 uses these bindings as function inputs and results. Lesson 3 returns a value from when; collections later build on the same distinction between a stable reference and changing data.",
        requirements:["Bind a fixed course title with val and a visit count with var.","Increment the count twice and print both values."],
        hints:["Let the compiler infer String and Int from the initializer.","Try to reassign the title, then read the compiler error to see which rule was violated."],
        checks:["The count increases from 1 to 3 and the title stays the same.","An attempted reassignment of the val is rejected by the compiler; the example is walkthrough-only in this app."]
      },
      {
        mentalModel:"A function packages a named transformation: it accepts values through parameters and produces a result with a declared type.",
        behavior:"The compiler checks that value is Int and that the expression value * 2 is also Int. Because the body is an expression after =, that expression is the function result; calling double(4) evaluates the multiplication and println writes the returned value followed by a newline.",
        useTradeoff:"A small pure function is easy to reuse and test. An expression body is concise for one expression; use a block body when several steps or early returns make the flow clearer. Keep units explicit in names or types to avoid mixing minutes with seconds.",
        walkthrough:["Input: double receives value = 4.","The body evaluates 4 * 2 and returns the Int 8; println receives that result.","Output: the console shows 8 and a newline. A negative input also doubles; this function does not validate a domain-specific range."],
        misconception:"The function name is not the result: callers must invoke double with parentheses and an argument. Kotlin's inferred local types do not mean the language is dynamically typed; the compiler still checks the expression's type.",
        boundary:"Int multiplication can overflow for large inputs. If the domain needs a range check or larger values, define that contract rather than trusting every caller. Side effects inside a function also make it harder to reason about than this pure example.",
        connection:"Lesson 1 introduced val/var and inferred types. Lesson 3 uses a function-like expression to classify a value; later tests and project checkpoints can exercise normal and boundary inputs independently.",
        requirements:["Write minutesToSeconds(minutes: Int): Int and return the converted value.","Call it with zero, one, and a larger value and print each result."],
        hints:["A minute contains 60 seconds, so multiply once inside the function.","Keep printing at the call site so the conversion function stays reusable."],
        checks:["0 maps to 0, 1 maps to 60, and 5 maps to 300.","The declared return type matches the expression, and large input limitations are documented."]
      },
      {
        mentalModel:"when is a multiway decision that can also produce a value. Each arrow associates one matching condition with the expression to use for that case.",
        behavior:"Kotlin evaluates the subject score, checks entries in order, and evaluates only the first matching branch. 90..100 includes both endpoints; 0 until 90 includes 0 but excludes 90. Because the result is assigned to label, the when expression must cover all possible Int values, which else handles.",
        useTradeoff:"A when expression keeps related cases together and returns a value for later use. For a few simple boolean conditions, if may be clearer. Specific ranges document valid domain boundaries, while else can hide unexpected cases if input validation is absent.",
        walkthrough:["Input: score = 90.","The first range includes 90, so Kotlin selects high and does not evaluate the later branch.","Output: label is high. A score of 89 yields review; -1 and 101 yield invalid."],
        misconception:"Range syntax does not make every interval inclusive. The until operator excludes its upper endpoint, and else does not mean the input is valid.",
        boundary:"Check 0, 89, 90, 100, and out-of-domain scores. If the domain is only 0 through 100, reject invalid scores rather than quietly treating them as ordinary labels. Integer overflow can also affect computed ranges.",
        connection:"Functions from lesson 2 can contain this classification, and val from lesson 1 can bind its result. Later input validation and tests should make each endpoint and invalid state explicit.",
        requirements:["Classify scores into high, review, and invalid using a when expression.","Add explicit behavior for the exact boundaries and keep the result in an immutable val."],
        hints:["Use 90..100 for the inclusive upper band and 0 until 90 for the lower band.","Run one case below, at, and above each boundary."],
        checks:["89 is review, 90 and 100 are high, and -1/101 are invalid.","The expression is exhaustive and every output can be explained by one matching branch."]
      }
    ],
    swift: [
      {
        mentalModel:"let and var describe whether a name can be assigned again. Swift encourages stable constants so the points where state changes are visible.",
        behavior:"The compiler infers String for course and Int for completed. completed += 1 reads the current integer, computes the next integer, and assigns it back. The binding course cannot be reassigned, though a let reference to a mutable class instance would not freeze that instance's properties.",
        useTradeoff:"Use let by default and var only for state that must change. This narrows the places to debug when a value unexpectedly changes. For a sequence of transformations, new let bindings may be clearer than repeatedly mutating one variable.",
        walkthrough:["Input: course is bound to Swift and completed to Int 0.","The increment computes 0 + 1 and stores it in completed; the original course binding remains fixed.","Output: completed is 1. An attempt to assign another title to course is rejected during compilation."],
        misconception:"let makes a binding constant, not necessarily an object graph immutable. A reference-type object can still expose mutable state through a let reference.",
        boundary:"Swift's standard integer arithmetic traps on overflow rather than silently wrapping; use reporting or wrapping operations only when that behavior is intended. A constant can still contain an optional value of nil, which later lessons must unwrap safely.",
        connection:"Lesson 2 passes these values through labeled function parameters. Lesson 3 uses switch to classify them; later value types, optionals, and tests build on precise bindings.",
        requirements:["Use let for a fixed title and var for a completed-item count.","Increment the count and print the two values."],
        hints:["Let Swift infer the types from the initial values.","Try changing the let binding once to observe the compiler's diagnostic."],
        checks:["The count changes and title does not.","The compiler accepts the intended mutation and rejects reassignment of the constant."]
      },
      {
        mentalModel:"A function argument label is the name callers read; the internal parameter name is the name the function body reads. They can express the same value differently for each audience.",
        behavior:"The caller must write the external label person. Inside the body the parameter is named name, and string interpolation inserts that String into a new result. This single-expression function uses Swift's implicit return feature, available since Swift 5.1.",
        useTradeoff:"Labels make call sites read like short phrases and can encode units or roles. They add words, so use them where they improve clarity; omit an external label with _ when the value is self-explanatory or a label would be awkward.",
        walkthrough:["Input: the call supplies Lee under the person label.","Swift binds Lee to the internal name parameter and evaluates the interpolated string.","Output: the returned String is Hello, Lee!; calling the function alone does not print it."],
        misconception:"The external label is not a second argument and does not rename the local variable. A function that returns a String has no printing side effect unless it explicitly prints.",
        boundary:"Labels are part of a function's API, so changing one can break callers. Interpolating untrusted data into display text is different from building SQL or shell syntax; use the destination API's safe parameterization for those contexts.",
        connection:"Lesson 1's bindings supply values to functions. Lesson 3 chooses a result based on a value; later API design and unit conversion work use labels to make call sites self-documenting.",
        requirements:["Write a function that formats a temperature with an external unit label and a distinct internal name.","Call it using the label and return a String without printing inside the helper."],
        hints:["Use the form func format(value label: Type) -> String.","Include a single interpolated expression for the returned message."],
        checks:["The call site names the argument, the function body uses its internal name, and the result is the expected String.","The example compiles under Swift 5.1 or newer because it uses an implicit single-expression return."]
      },
      {
        mentalModel:"switch compares one value against a set of patterns and sends control to the matching case. Swift requires the cases to account for all possible values, unless a default handles the remainder.",
        behavior:"For an Int score, Swift evaluates cases in order. 90...100 includes both endpoints; 0..<90 includes zero and excludes 90. In this example each case executes print, so it is a switch statement and works without relying on newer switch-expression syntax.",
        useTradeoff:"switch is clearer than deeply nested if statements when there are several mutually exclusive cases. Ranges are compact but should be explicit about inclusivity. A default is useful for open-ended values, but validation may be better when invalid values should be rejected.",
        walkthrough:["Input: score is 90.","The first closed range includes 90, so the switch executes print(\"high\") and exits that switch.","Output: the console prints high. 89 prints review; -1 or 101 prints invalid."],
        misconception:"A switch does not fall through automatically to the next case as in some languages. Also, a default branch handles unmatched values; it does not prove those values are acceptable.",
        boundary:"Test both ends of every range and values outside the valid domain. An invalid external score should often become a validation error rather than just the label invalid. Avoid exhaustive defaults for enums if you want the compiler to reveal newly added cases.",
        connection:"Lesson 2 returns formatted strings from a function; this switch can choose the classification that function returns. Later enums, error handling, and the capstone use exhaustive branching to represent states safely.",
        requirements:["Classify 0...100 into high and review bands and report other values as invalid.","Use a switch statement that prints exactly one label for each input."],
        hints:["Use 90...100 and 0..<90, then add default.","Test 89, 90, 100, -1, and 101."],
        checks:["Every tested value selects exactly one case.","The code uses print in cases and does not depend on switch expressions introduced in Swift 5.9."]
      }
    ],
    dart: [
      {
        mentalModel:"A Dart variable name is a binding to a value. var permits rebinding; final permits one assignment at runtime; const requires a compile-time constant and represents a deeply immutable constant value.",
        behavior:"The compiler infers count as int and label as String. count += 1 stores a new integer; the final label cannot be rebound. The const modifier is stricter than final because its initializer must be known at compile time.",
        useTradeoff:"Use final when a value is computed at runtime but should not be reassigned. Use const for fixed values available at compile time, including reusable constant objects. Use var only when the binding itself changes; final does not make arbitrary referenced objects immutable.",
        walkthrough:["Input: count starts at 2, label is initialized to Dart, and the binding label is final.","Dart increments count to 3. It never reassigns label, so the final constraint is respected.","Output: count is 3 and label is Dart. Replacing final with const for a runtime-computed label would only work if its value were compile-time constant."],
        misconception:"final and const are not synonyms: final fixes a binding after runtime initialization; const fixes a compile-time constant and its constant object graph.",
        boundary:"A final variable can refer to an object whose mutable fields or collection contents change. Choose an immutable collection API when the contents must also stay fixed. Inferred types remain static, so a later value must still fit the inferred type.",
        connection:"Lesson 2 uses these bindings in functions with named parameters. Lesson 3 builds collections; later classes and asynchronous code rely on choosing mutability deliberately.",
        requirements:["Track a mutable count with var, a runtime-selected label with final, and a literal constant threshold with const.","Print each value and explain which name can be rebound."],
        hints:["A count computed from input is not a compile-time constant.","Try modifying a list referenced by final to observe the difference between binding and collection mutability."],
        checks:["The count changes, while final and const bindings are never reassigned.","The const initializer is a literal or another compile-time constant."]
      },
      {
        mentalModel:"Named parameters let a function call label the role of each value. The parameter's type describes what the function accepts; required marks a named argument callers must provide.",
        behavior:"The curly-brace parameter group declares named arguments. greet cannot be called without name because it is required; title defaults to Learner if omitted. The arrow body returns its string expression, and interpolation inserts the selected title and name.",
        useTradeoff:"Named arguments help when a function has several options or same-typed values with different roles. For short, obvious operations positional arguments may be simpler. Defaults reduce repetitive calls but can hide a meaningful choice if the default is surprising.",
        walkthrough:["Input: greet(name: 'Kai') supplies the required value and omits title.","Dart binds title to its default Learner, then evaluates the interpolated expression.","Output: Learner Kai. Supplying title: 'Dr.' changes only that part of the result."],
        misconception:"A default does not make every named parameter optional in every sense; required values must still be provided. Named parameters are called by name, not by their position in the declaration.",
        boundary:"Null safety distinguishes a missing argument from an explicit null when the parameter is non-nullable. Avoid defaults that imply unsafe permissions or expose secrets. Multiple parameters with similar types benefit especially from precise names.",
        connection:"Lesson 1 establishes stable and mutable values. Lesson 3 groups values in collections; later constructors and APIs use named parameters to make configuration safer to call.",
        requirements:["Write a formatter with a required id and optional label defaulting to 'Learner'.", "Call it once with only the id and once with both arguments."],
        hints:["Declare the parameters inside braces and mark id required.","Return the formatted string from an arrow function."],
        checks:["Omitting id produces a static error; omitting label uses the default.","Both calls return the expected text without printing inside the helper."]
      },
      {
        mentalModel:"A List keeps a sequence, a Set keeps unique values, and a Map associates keys with values. Collection literals make these different intentions visible in the code.",
        behavior:"The typed list contains 8, 10, 10 in order. The set spread reads each list element and inserts it; the second 10 is already present, so the set retains one copy. Dart equality and hashCode determine whether set values count as duplicates.",
        useTradeoff:"Use a List when order or duplicates matter, a Set for membership/uniqueness, and a Map for keyed lookup. Converting to a set discards duplicate occurrences and should not replace the original list when frequency matters.",
        walkthrough:["Input: scores is [8, 10, 10].", "The set literal spreads the three values into a new set; 8 is inserted, then 10, and the duplicate 10 has no additional effect.","Output: unique contains {8, 10} while scores still contains three entries. Set iteration is not a substitute for a meaningful ordered list."],
        misconception:"A set is not just a list with a different display. It intentionally removes equal duplicates; a map is not a two-column list but a key-to-value lookup structure.",
        boundary:"For custom objects, equality/hashCode must agree for uniqueness to work as intended. Mutating a key in a hash-based collection can break lookup assumptions. Empty collections and duplicate-heavy input should be tested.",
        connection:"Lessons 1-2 provide the bindings and function inputs that feed collections. Later filtering, map lookups, and project checkpoints use the right collection for the data's access pattern.",
        requirements:["Keep the source scores as a List and make a Set of unique scores.","Also build a Map from learner id to score and look up a missing id safely."],
        hints:["Use an explicit type argument when inference would be unclear.","Check whether the map contains a key before treating a missing lookup as a real score."],
        checks:["The source list length remains three and the unique set has two values.","The map returns the correct score for a present id and handles an absent id deliberately."]
      }
    ],
    scala: [
      {
        mentalModel:"A val gives a name to one result and cannot be rebound; var allows rebinding. Immutability makes the history of a value easier to follow, especially when collections are transformed into new values.",
        behavior:"The compiler infers String for course and Int for count. count += 1 is assignment syntax that updates the var by calculating a new Int; course cannot be reassigned. A val reference alone does not make a mutable object immutable.",
        useTradeoff:"Use val for most names and var for deliberate stateful algorithms or loops. Immutable code is easier to reason about but can allocate intermediate results; later collection APIs offer lazy alternatives when measurement shows allocation matters.",
        walkthrough:["Input: course is Scala and count is 0.","The increment computes 1 and rebinds count because it is a var. No new value is assigned to course.","Output: count is 1 and course remains Scala. The compiler rejects a later count = \"one\" because the inferred type is Int, so a String cannot be assigned to count."],
        misconception:"Scala is statically typed even when a type annotation is omitted; inference fills in the type at compile time. val makes a binding immutable, not necessarily its referenced object.",
        boundary:"Int is bounded, so a long-running counter can overflow. A mutable reference stored in val may still change, which can surprise code sharing that reference across threads.",
        connection:"Lesson 2 uses vals for expressions and function results. Lesson 3 transforms immutable collections; later case classes, options, and effect handling make value-oriented design practical in larger programs.",
        requirements:["Use val for a fixed course name and var for a count that changes twice.","Print the final values and annotate a type only where it helps readability."],
        hints:["Let the compiler infer String and Int, then inspect the editor/compiler type information.","Replace var with val and observe the rejected reassignment."],
        checks:["The count moves from zero to two and the title stays fixed.","The program remains statically checked even though local types were inferred."]
      },
      {
        mentalModel:"In Scala, many constructs are expressions: they produce values. A method call can therefore be composed with a branch whose selected branch also becomes a value.",
        behavior:"double(3) evaluates to 6. The if expression compares 6 with 5, evaluates only the true branch, and binds the String large to label. In Scala 3, then is part of the conditional syntax; Scala 2 uses a different if form.",
        useTradeoff:"Expression-oriented code avoids a separate mutable result variable. It is concise for small branches, while longer branches may be clearer as a named method. Keep both branches' result types aligned to avoid an overly broad inferred type.",
        walkthrough:["Input: n = 3 is passed to double.","double returns 3 * 2 = 6. The condition 6 > 5 is true, so the else expression is not evaluated.","Output: label is large. For n = 2, double returns 4 and label is small."],
        misconception:"The last expression is a result; it is not an implicit print. Also, the example's then keyword assumes Scala 3, so it should not be copied unchanged into Scala 2.",
        boundary:"Integer multiplication may overflow for large values. A branch with effects can make evaluation order matter; keep pure classification separate when repeatability is important.",
        connection:"Lesson 1 introduced immutable bindings. Lesson 3 chains transformations that each return new collections; later types and tests use expression results to make behavior composable.",
        requirements:["Write a pure method that classifies a number as negative, zero, or positive.","Bind the resulting label with val and include an explicit boundary case for zero."],
        hints:["Use a Scala 3 if/then/else expression or a match expression.","Each branch should return the same result type, such as String."],
        checks:["Inputs -1, 0, and 1 produce three intentional labels.","The code's syntax version is stated and no branch relies on printing as its result."]
      },
      {
        mentalModel:"An immutable collection behaves like a value: map and filter describe a new result while leaving the original collection available unchanged.",
        behavior:"List(2,5,8) is a strict immutable List. map visits each element and multiplies it by two, creating List(4,10,16); filter then keeps values greater than five, creating List(10,16). The underscore is shorthand for the current lambda parameter.",
        useTradeoff:"This pipeline reads in transformation order and avoids in-place mutation. For a very large strict collection, each stage can allocate an intermediate collection; Iterator or a view can defer work, but adds complexity and should follow measurement.",
        walkthrough:["Input: the original list is 2, 5, 8.","map produces 4, 10, 16. filter tests those results and keeps 10 and 16.","Output: result is List(10, 16); the original list is still List(2, 5, 8)."],
        misconception:"map does not filter, and filter does not transform retained values. Chaining creates a result; it does not mutate the source List.",
        boundary:"An empty list produces an empty list at both stages. Beware expensive work in a map that is later discarded by filter; filtering earlier can reduce work when it preserves meaning. Do not introduce lazy views without considering repeated traversal.",
        connection:"Lessons 1-2 teach stable names and expression results. This lesson combines them; later APIs use Option/Either and project data pipelines where explicit transformations are easier to test.",
        requirements:["Keep only passing scores, then transform them into a report-ready value.","Keep the original scores available and test an empty list."],
        hints:["Filter before an expensive map when the filter depends only on the source value.","Use named lambda parameters if underscore shorthand obscures what is being transformed."],
        checks:["The output values match the chosen transformation and threshold.","The source list is unchanged and an empty input returns an empty result."]
      }
    ],
    r: [
      {
        mentalModel:"An R name binds to an object, and <- reads visually like assigning a result into that name. str is an inspection tool that reveals an object's type and shape rather than merely printing its values.",
        behavior:"c(82, 91, 76) constructs a numeric vector (double by default). Assignment binds it to scores. str reports a numeric vector with three positions; it does not alter scores or calculate a summary.",
        useTradeoff:"Vectors are R's basic unit for data analysis, so inspect shape and type before applying operations. <- is idiomatic at the top level; = is also accepted in many assignments but has other roles, so consistent arrows can improve readability.",
        walkthrough:["Input: the three numeric literals are passed to c.","R combines them into one double vector, binds the vector to scores, and str reads its structure.","Output: the console describes num [1:3] 82 91 76. Scores remains a three-element vector."],
        misconception:"The left arrow does not mean a mathematical comparison or a one-way pipeline. R objects can have attributes and dimensions that are not obvious from printing a few values.",
        boundary:"R may coerce mixed vector elements to one common type; a single character value can turn numbers into text. Large data frames are not the same as atomic vectors, and str is useful for discovering that difference.",
        connection:"Lesson 2 applies vectorized arithmetic to the vector created here. Lesson 3 introduces missing values; later data-frame and statistical work depends on inspecting shape and type before analysis.",
        requirements:["Create a temperature vector with at least four measurements and inspect its structure.","Create a mixed example separately and observe what common type R chooses."],
        hints:["Use c(...) to build a vector and str(...) to inspect it.","Use typeof and length as follow-up questions when structure is unclear."],
        checks:["The vector has the expected length and numeric type.","The learner can explain any type coercion seen in the mixed example."]
      },
      {
        mentalModel:"Vectorization means describing an operation on a whole vector; R applies the operation position by position instead of asking you to write a loop for each element.",
        behavior:"The scalar 1.08 is recycled across the three prices. R multiplies each corresponding pair and produces a new numeric vector; prices is not changed. This ordinary scalar recycling is expected and produces no length warning.",
        useTradeoff:"Vector operations are concise and use R's optimized primitives. They work best when vectors align by position and length. For large intermediate objects or complicated conditional logic, measure memory and consider chunked or specialized approaches.",
        walkthrough:["Input: prices is 10, 20, 30 and the tax multiplier is 1.08.","R pairs each price with 1.08, calculating 10.8, 21.6, and 32.4.","Output: with_tax is a new vector of those results; prices remains 10, 20, 30."],
        misconception:"Vectorization is not a magical operation on sets: elements are paired by position and recycling rules apply. A result name does not automatically overwrite the input.",
        boundary:"When lengths differ by a non-multiple, R warns about recycling; a shorter vector that divides the longer length can recycle silently. Check lengths explicitly when both inputs should correspond row-by-row, and watch memory when creating multiple large vectors.",
        connection:"Lesson 1 created and inspected a vector. Lesson 3 handles missing values that may flow through vector calculations; later analysis combines vectors with named data-frame columns and summaries.",
        requirements:["Convert a vector of distances from kilometers to miles without changing the original.","Try a deliberately mismatched conversion vector and explain any recycling warning or result."],
        hints:["Multiply by a named conversion factor and inspect both vectors afterward.","Use length() to check whether two vectors are meant to align elementwise."],
        checks:["Each converted value matches its input and factor within a small rounding tolerance.","The original vector remains unchanged and a length mismatch is handled deliberately."]
      },
      {
        mentalModel:"NA is a marker that a value is unavailable or unknown. It is not zero, false, or a string, so calculations that need a number must decide how missing observations should affect the result.",
        behavior:"The vector combines two numeric observations with a missing numeric value. mean normally propagates that unknown and returns NA; with na.rm=TRUE it excludes missing entries before calculating the mean of 4 and 9, which is 6.5.",
        useTradeoff:"Removing missing values is reasonable only when the analysis question allows it. It can bias a result if missingness is systematic, so inspect and report how much data was removed rather than enabling na.rm everywhere.",
        walkthrough:["Input: x is 4, NA, 9.","mean(x) cannot produce a fully observed mean, so it returns NA. mean(x, na.rm=TRUE) removes the missing position and computes (4 + 9) / 2.","Output: 6.5 for the filtered calculation, plus one missing observation that should still be reported."],
        misconception:"NA is not equal to itself in ordinary comparisons; x == NA can yield NA rather than a useful true/false answer. Use is.na to test missingness.",
        boundary:"If all values are missing, na.rm=TRUE leaves no observations and mean returns NaN with a warning. Count missing entries, preserve the original data, and distinguish NA from NaN, which represents an undefined numeric result.",
        connection:"Lesson 2's vectorized calculations can propagate NA. This lesson establishes explicit missing-data policy before later data frames, modeling, and the capstone summarize real-world records.",
        requirements:["Count missing observations before calculating a mean.","Report both the mean under an explicit removal policy and the number of values excluded."],
        hints:["Use is.na(x) to build a logical vector and sum it to count missing values.","Test the all-missing case rather than assuming the result is an ordinary number."],
        checks:["The example reports one missing value and a mean of 6.5 for observed values.","An all-missing input is reported as having no observed mean instead of being presented as zero."]
      }
    ],
    matlab: [
      {
        mentalModel:"A MATLAB array is a rectangular container with a shape; even a single number is an array. Square brackets combine values into rows or columns, and scripts execute a sequence of workspace commands.",
        behavior:"The spaces inside brackets create a 1-by-3 row vector of doubles. mean operates along the first nonsingleton dimension, which for this row produces one scalar average. The semicolon suppresses intermediate display but does not prevent assignment.",
        useTradeoff:"Arrays make numerical operations concise and are central to MATLAB's design. A script is convenient for a one-off workflow, while reusable logic belongs in a function with explicit inputs and outputs. Large arrays consume memory, so avoid unnecessary copies.",
        walkthrough:["Input: scores is [82 91 76], a row vector with three elements.","mean reads the vector along its non-singleton dimension and adds the values before dividing by three.","Output: averageScore is 83. The semicolon suppresses displaying the assignment result; omitting it would show the value in the Command Window."],
        misconception:"Brackets create arrays but commas and spaces can both separate columns. A semicolon at the end suppresses display; inside brackets a semicolon starts a new row.",
        boundary:"Rows and columns have different shapes, which affect matrix operations and broadcasting. MATLAB arrays use one-based indices later in the course. Avoid assuming a row-oriented function behaves the same on a matrix with many rows.",
        connection:"Lesson 2 indexes the vector created here. Lesson 3 moves repeated analysis into a function; later matrix operations and visualization build on explicit shapes and dimensions.",
        requirements:["Create a row vector of measurements and calculate mean, minimum, and maximum.","Display a labeled summary without changing the source vector."],
        hints:["Use square brackets and built-in summary functions.","Use size and numel to verify shape and count before summarizing."],
        checks:["The vector shape is 1-by-N and all three summaries match manual calculations.","A column-vector variant is tested so dimension assumptions are visible."]
      },
      {
        mentalModel:"An index is a position used to select data. MATLAB starts positions at 1, and end is a context-sensitive shortcut for the last valid position in the dimension being indexed.",
        behavior:"values(1) selects the first element and values(end) resolves to values(3), because the vector has three entries. Parentheses perform indexing; attempting index 0 or index 4 raises an indexing error.",
        useTradeoff:"Indexing gives direct access to pieces of an array. It is concise when shape is known, but hard-coded numeric positions can become wrong when the input length changes; end or logical indexing can express intent better.",
        walkthrough:["Input: values contains 4, 7, 9.","MATLAB resolves index 1 to 4 and end to the third and final position, 9.","Output: first is 4 and last is 9. If values is empty, end does not identify a real element and the selection fails."],
        misconception:"The first index is not zero. In a matrix, linear indexing and row/column indexing can visit data differently, so end depends on its indexing context.",
        boundary:"Check bounds before indexing external or variable-length data. An empty array has no first or last element. MATLAB stores matrices column-major, which matters for reshaping and performance but not for the simple row-vector example.",
        connection:"Lesson 1 introduced array shape. Lesson 3 wraps indexing and computation in a function; later matrix lessons distinguish linear indices from row/column subscripts.",
        requirements:["Extract the first, middle, and final measurement from a vector.","Handle a vector too short to have a middle element without indexing past its bounds."],
        hints:["Use end for the final position and compute the middle only after checking numel.","Try an empty vector and a one-element vector as separate cases."],
        checks:["Indices return the expected values for lengths 1, 3, and a longer vector.","Empty or undersized input produces a deliberate message or result, not an unhandled indexing error."]
      },
      {
        mentalModel:"A script is a sequence run in the caller's workspace; a function is a reusable unit with named inputs, outputs, and its own workspace.",
        behavior:"The function declaration names addValues and binds the input array to values. sum calculates a scalar, which is assigned to output total. Calling addValues([2 3]) returns 5 without creating or overwriting unrelated caller variables except the variable that receives the result.",
        useTradeoff:"Use scripts to orchestrate a workflow and functions to package logic that deserves reuse and isolated testing. Local function workspaces reduce accidental name collisions, but MATLAB's file and function naming rules should be followed for discoverability.",
        walkthrough:["Input: the caller passes [2 3] as values.","Inside the function, sum(values) computes 5 and assigns it to total.","Output: the caller receives 5. Save the primary function in addValues.m so MATLAB can resolve the function by its name."],
        misconception:"A function does not automatically print its result. The output variable is returned to the caller; a script's current workspace behavior is different.",
        boundary:"Validate empty arrays, nonnumeric values, and unexpected dimensions according to the function contract. Shadowing a built-in name or relying on a script-created variable makes code fragile. The project app does not execute MATLAB examples.",
        connection:"This function consumes arrays and indices from lessons 1-2. Later tests and the capstone can call it repeatedly with ordinary, empty, and invalid measurements without replaying an entire script.",
        requirements:["Save a function that computes a total and mean from an input vector.","Call it from a short script and display labeled outputs."],
        hints:["Use an explicit input argument and output variable.","Keep data loading and display in the script; keep calculation in the function."],
        checks:["For [2 3 5], the function returns total 10 and mean 10/3.","An empty input or invalid type follows a documented validation rule."]
      }
    ],
    lua: [
      {
        mentalModel:"local gives a name a limited lexical home: code can use it within its block and nested blocks, while unrelated code cannot access it as a global.",
        behavior:"Lua creates local bindings for name and count. print receives their values and writes them separated by tabs followed by a newline. Without local, a new assignment to an undeclared name writes into the global environment in ordinary Lua code.",
        useTradeoff:"Prefer locals for predictable code and fewer accidental collisions. Globals can be appropriate for module or environment interfaces, but accidental globals make tests order-dependent and harder to debug.",
        walkthrough:["Input: name is Lua and count is 2.","The local declarations bind both values in the current lexical scope. print reads them and formats them as arguments.","Output: the console shows Lua, a tab, 2, and a newline. After the block ends, these locals are out of scope."],
        misconception:"local does not make the value immutable; a local variable can be reassigned. It controls name visibility, not whether a table referenced by the local can be mutated.",
        boundary:"Reading an undeclared global often yields nil rather than an immediate error, so spelling mistakes can hide. Lua versions and host environments may configure globals differently; keep module dependencies explicit.",
        connection:"Lesson 2 stores structured records in tables; lesson 3 returns both a result and an error. Later modules and the capstone use locals to keep state ownership clear.",
        requirements:["Declare a local label and count, update the count, and print both.","Place a second local inside a do block and confirm it cannot be used afterward."],
        hints:["Use local on every name that should stay within the current chunk or function.","Enable a Lua language server or linter to catch accidental globals."],
        checks:["The updated count prints correctly.","The inner local is out of scope after its block and no accidental global was created."]
      },
      {
        mentalModel:"A Lua table is a flexible associative container. Numeric keys can form a sequence, string keys can form record-like fields, and both shapes can exist in one table.",
        behavior:"The literal creates one table with name and score fields. learner.name is syntactic sugar for learner[\"name\"]. A field lookup returns Tao; a missing key returns nil. Lua tables are mutable references, so changes through one alias affect the same table.",
        useTradeoff:"Tables are simple and versatile for records, maps, and sequences. That flexibility means the program must establish conventions: sequence indices usually start at 1, and mixed keys can make iteration and length behavior less obvious.",
        walkthrough:["Input: the table stores the string Tao under key name and number 8 under key score.","The dot lookup asks for key name and returns its associated value.","Output: print displays Tao. Adding learner.name = 'Ren' changes the existing table, so any alias sees Ren."],
        misconception:"Lua has no separate built-in array type here; the sequence is a table convention. A table's # operator is not a reliable count for a sequence with holes.",
        boundary:"Use ipairs for a conventional contiguous sequence and pairs for key-value iteration, with no guaranteed key order. A missing field is nil and can be confused with an absent value; represent false separately when it is meaningful.",
        connection:"The local binding from lesson 1 can safely own a table reference. Lesson 3 uses multiple returns to report success or failure; later modules build table-backed records and APIs.",
        requirements:["Create a learner record with a name and score plus a separate list-like table of scores.","Update one field and safely handle a missing optional field."],
        hints:["Use named keys for the record and integer keys beginning at 1 for a sequence.","Check for nil before formatting or arithmetic with optional fields."],
        checks:["The named field lookup returns the expected value.","A missing field does not crash the program, and the sequence has no unexplained holes."]
      },
      {
        mentalModel:"A Lua function can return a tuple-like sequence of values. A common convention is to return useful data on success, or nil plus an explanation on failure.",
        behavior:"divide checks whether b is zero first. On the error path it returns two values, nil and a message. On success it returns one quotient. The assignment local result, err receives return positions; a missing second return becomes nil.",
        useTradeoff:"A result-and-error pair is lightweight and idiomatic for small utilities. Callers must check it consistently. For complex states or many failure kinds, a tagged table or explicit result object may communicate cases more clearly.",
        walkthrough:["Input: divide(8, 2) checks b, skips the zero branch, and computes 8 / 2.","The function returns 4; the caller stores 4 in result and nil in err.","Output: result is 4 and err is nil. With divide(8, 0), result becomes nil and err becomes 'zero divisor'."],
        misconception:"Multiple returns are sensitive to expression position: a function call may contribute all its values in a final argument/return position but only one value in some nested contexts. Do not assume every caller receives the error automatically.",
        boundary:"Check the error before using result; zero, negative divisors, floating-point values, and NaN may need domain rules. Lua's floating-point division behavior differs from integer division expectations, so document whether fractions are valid.",
        connection:"This lesson uses tables and local names from the first two lessons. Later modules, testing, and the capstone use explicit results to distinguish expected failures from crashes.",
        requirements:["Write a lookup function that returns a found value or nil plus a useful reason.","Make the caller branch on the error before using the value."],
        hints:["Return nil, message for expected absence and value for success.","Test that both result and error variables have the intended values."],
        checks:["A successful lookup returns data with no error.","A missing key returns a readable reason and is not mistaken for a valid value."]
      }
    ],
    perl: [
      {
        mentalModel:"A scalar is one Perl value, and its leading sigil tells readers which kind of container a name refers to. my gives that name lexical scope so it belongs to a limited block or file region.",
        behavior:"$name and $count are scalars. Perl may interpret a scalar as a number or string depending on the operation; the double-quoted string interpolates both values, and \\n adds a newline. With strict and warnings enabled, accidental undeclared names and suspicious conversions are easier to catch.",
        useTradeoff:"Perl's context-sensitive scalars are flexible for text processing, but can surprise when numeric and string meanings mix. Use clear validation at input boundaries and keep lexical variables local with my.",
        walkthrough:["Input: $name is Rae and $count is numeric 2.","The double-quoted string expands both scalar values, appends a newline escape, and print writes the resulting text.","Output: Rae has 2 lessons followed by a newline. The stored count remains a scalar value rather than a preformatted string."],
        misconception:"The sigil is part of how a variable is written, not part of its stored data. A scalar can contain text or a number; Perl does not enforce one static scalar type here.",
        boundary:"Numeric conversion of nonnumeric strings can produce warnings or surprising values. Use strict/warnings, validate external text, and use parameterized database or process APIs rather than interpolating untrusted text into executable syntax.",
        connection:"Lesson 2 introduces arrays and hashes with different sigils. Lesson 3 branches over array input; later regular-expression and file-processing work relies on knowing whether an expression is a scalar or a list.",
        requirements:["Print a learner's name and lesson count using lexical scalars.","Handle a name containing quotes or punctuation without changing the output format unexpectedly."],
        hints:["Use my for each variable and include use strict; use warnings; in a real script.","Double quotes interpolate; single quotes preserve variable-looking text."],
        checks:["The output contains the current name and count and ends with a newline.","A nonnumeric count is rejected or reported rather than silently treated as a meaningful number."]
      },
      {
        mentalModel:"An array is an ordered list and a hash maps keys to values. Their sigils identify the collection, while an element access uses a scalar sigil because it produces one value.",
        behavior:"@scores holds three values. %profile maps name to Rae and level to new. $profile{name} selects one scalar value by key. In scalar context, an array behaves differently than in list context, so use scalar @scores when asking for its count.",
        useTradeoff:"Use arrays for ordered repeated items and hashes for direct keyed lookup. Hash key iteration order should not be relied on. For records requiring fixed fields, modules or object types can later provide stronger structure.",
        walkthrough:["Input: @scores contains 8, 10, 9; %profile maps name to Rae.","The hash lookup uses key name and returns one scalar. scalar @scores evaluates the number of entries rather than their list values.","Output: the name is Rae and the count is 3. Looking up an absent key yields undef, not a made-up default."],
        misconception:"The sigil changes with context: @scores denotes a list, while $scores[0] denotes one element. A hash is not a list with stable ordered positions.",
        boundary:"An absent hash key and a key whose value is undef can look similar; use exists when the distinction matters. Untrusted keys should be validated, and hashes should not be serialized or displayed by assuming iteration order.",
        connection:"Lesson 1's scalars are the values stored in these containers. Lesson 3 loops over an array; later file and API lessons combine hashes for records with arrays for collections.",
        requirements:["Count scores, find a profile field, and handle a missing optional field.","Preserve score ordering while looking up a learner by hash key."],
        hints:["Use scalar @scores for the number of entries.","Check exists $profile{field} before treating an absent key as a stored value."],
        checks:["The array count is three and the hash returns the chosen field.","A missing field is distinguished from a present field with undef when the requirement needs that distinction."]
      },
      {
        mentalModel:"A foreach loop visits list elements in order and binds a loop variable to the current element. The if statement decides what action to take for each visited value.",
        behavior:"Perl evaluates @scores, assigns each element in turn to lexical $score, compares it numerically with 60, and executes the block for passing values. In Perl, that loop variable aliases the current element, so assigning to it can modify the array.",
        useTradeoff:"A loop is clear when each item needs decisions or side effects. For a simple transformation, map/grep can be shorter, but explicit loops help beginners see state changes and can make error handling more direct.",
        walkthrough:["Input: scores are 55, 60, and 75.","The loop sees 55 and does not enter the block; it sees 60 and 75 and enters because the comparison is inclusive.","Output: two pass messages. If the block assigned a new value to $score, it would also change that array element."],
        misconception:"foreach does not create a copy of every list value by default; the loop alias can modify the source. Also, >= is numeric comparison; use string comparison operators for textual values.",
        boundary:"A nonnumeric string in score data may coerce unexpectedly. Empty input should produce a count of zero, and exact threshold values need tests. Validate imported scores before numeric comparisons.",
        connection:"This loop consumes the array from lesson 2 and compares scalar values from lesson 1. Later tests, file parsing, and project checkpoints add validation and report totals without changing source data accidentally.",
        requirements:["Count passing scores and print the total, treating 60 as passing.","Do not modify the source array while iterating; reject or report invalid values."],
        hints:["Initialize a lexical counter before the loop and increment inside the condition.","Use warnings and test the value type before relying on numeric comparison."],
        checks:["For 55, 60, 75 the count is two; for an empty array it is zero.","The source values remain unchanged and malformed input is handled intentionally."]
      }
    ],
    haskell: [
      {
        mentalModel:"A Haskell binding gives a name to an expression's value. You do not update that name later; you describe how a value is computed and let functions compose those descriptions.",
        behavior:"main has type IO (), an action that performs effects and returns no meaningful value. Inside its do block, let binds greeting to a pure String expression; putStrLn is the IO action that writes it and a newline. Haskell is lazy, so the text is evaluated as output demands it.",
        useTradeoff:"Immutable bindings make pure code easier to reason about and test. Keeping IO in main makes the effect boundary visible. GHCi is useful for exploring expressions, while a small module with main is the right form to compile as a program.",
        walkthrough:["Input: running main enters the do block and binds greeting to the string Hello.","The putStrLn greeting action receives that String; the characters are evaluated as output writes them.","Output: the terminal prints Hello and a newline. No variable was mutated."],
        misconception:"let does not print and does not create a mutable variable. putStrLn has an IO type because it interacts with the outside world; pure expressions have no such side effect.",
        boundary:"String is a list of characters, so huge text can have different performance characteristics from packed text libraries. A let binding in a do block has no in; keyword, unlike some expression contexts.",
        connection:"Lesson 2 adds explicit types to pure functions. Lesson 3 recurses over immutable lists; later IO, testing, and project design separate pure transformations from external effects.",
        requirements:["Bind a greeting and print it with putStrLn.","Write a second pure binding that adds punctuation before output."],
        hints:["In a module, put let greeting = ... inside the do block without in; GHCi also accepts a top-level let interactively.","Keep printing in the IO action and string construction in a pure expression."],
        checks:["The output has the expected text and newline.","The learner can identify which expression is pure and which action performs IO."]
      },
      {
        mentalModel:"A type signature is a compact contract: values of the type to the left of an arrow go in, and the type on the right comes out.",
        behavior:"Int -> Int means double accepts one Int and returns an Int. Function arrows associate to the right, so Int -> Int -> Int would mean one Int followed by a function from Int to Int. Function application is written with spaces: double 4.",
        useTradeoff:"Signatures document intent and give helpful compiler errors, especially for public functions. Inference can fill in local details, but signatures make units and boundaries visible. Int is bounded; Integer is arbitrary precision with different performance costs.",
        walkthrough:["Input: double receives n = 4.","The right-hand side evaluates n * 2 using Int arithmetic and returns 8.","Output: double 4 is 8. Negative values are accepted too; the signature alone does not say that only nonnegative values are valid."],
        misconception:"The arrow is part of a function type, not a command that executes the function. Haskell's double 4 means application; parentheses are not required around the argument.",
        boundary:"Int has a bounded machine-dependent range; for arbitrary counts or large products, choose Integer or validate the range. Types do not express every business rule, so test negative or extreme values too.",
        connection:"Lesson 1 named a value; this lesson names and types a transformation. Lesson 3 applies recursive definitions to lists; later type constructors and tests describe richer success/failure contracts.",
        requirements:["Write a function converting hours into minutes with a type signature.","Test zero, a positive value, and a negative value according to a documented policy."],
        hints:["Use Int -> Int for bounded classroom examples, or Integer if the domain requires arbitrary size.","Remember function application separates the function and argument with whitespace."],
        checks:["3 hours produces 180 minutes and zero produces zero.","The signature matches the implementation and the negative-input policy is explicit."]
      },
      {
        mentalModel:"A list is either empty or one value followed by another list. Recursion handles those two shapes: a base case for empty and a recursive case that consumes one item.",
        behavior:"[] matches the empty list and returns 0. (x:xs) matches a nonempty list, binding its first value to x and the remainder to xs. The function adds x to the recursive sum of xs until the empty case is reached.",
        useTradeoff:"Pattern matching makes list structure explicit and is useful for learning recursive processing. For production aggregation, a standard fold or sum communicates intent and may have better strictness/performance behavior than an unoptimized recursive accumulator.",
        walkthrough:["Input: sumValues [3,5] matches x=3 and xs=[5], so it computes 3 + sumValues [5].","The next call matches x=5, xs=[], then calls sumValues []. The empty case returns 0.","Output: 3 + (5 + 0) = 8. Each recursive call removes one list constructor."],
        misconception:"The recursive case must make progress toward a base case. Reversing the patterns or recursing on the same list can cause nontermination or a missing-case error.",
        boundary:"An infinite list never reaches the empty case, though laziness can sometimes allow partial results. A naive sum can build a large thunk on big inputs; strict folds address that trade-off when needed.",
        connection:"The function-signature lesson gives sumValues a list-to-number contract. Later algebraic data types and error handling use the same exhaustive pattern matching; project data pipelines replace hand recursion with standard folds where appropriate.",
        requirements:["Trace and implement a sum for empty and nonempty integer lists.","Add a count function using the same two list shapes."],
        hints:["The base case should return the neutral value for addition: zero.","In each recursive case, pass only the tail to the next call."],
        checks:["sumValues [] is 0 and sumValues [3,5] is 8.","A three-element input makes exactly three recursive steps before the empty case."]
      }
    ],
    elixir: [
      {
        mentalModel:"In Elixir, = is a pattern match. When a pattern contains an unbound name, matching a value binds that name; later assignments create a new binding rather than mutating the old value.",
        behavior:"name matches the string Ivo and count matches 2. String interpolation reads the current bindings to create a new string, then IO.puts writes that string with a newline. Values themselves are immutable.",
        useTradeoff:"Immutable values make concurrent code easier to reason about because one process cannot change another process's data behind its back. Rebinding a local is concise, but pinning is needed when a match should compare against an existing value.",
        walkthrough:["Input: name is bound to Ivo and count to 2.","Elixir interpolates both names into a new string and passes that value to IO.puts.","Output: Ivo: 2. A later count = 3 binds count to a new integer; it does not alter the earlier integer value."],
        misconception:"Elixir values stay immutable, but a variable name can be rebound. An ordinary pattern name can bind a new value; prefix an existing name with ^ when the pattern must match its earlier value.",
        boundary:"Rebinding can surprise when a name is reused far below in a function. External data can still have unexpected shapes; match on expected shapes and handle alternatives instead of assuming a string or number.",
        connection:"Lesson 2 uses pattern matching in case clauses. Lesson 3 transforms immutable enumerables; later tagged tuples, errors, and supervised processes build on immutable messages and explicit state transitions.",
        requirements:["Bind a learner and count, rebind count to a new integer, and explain that the old integer value is unchanged.","Use ^count in a separate pattern that must match the current count rather than rebinding it."],
        hints:["Use ^name only when the existing binding must be matched.","Keep ordinary new bindings unpinned so the match can introduce them."],
        checks:["Interpolation prints the current bindings.","An ordinary count = 3 rebinds the name; a pattern using ^count accepts only the currently bound value and rejects a different value."]
      },
      {
        mentalModel:"case chooses one expression by comparing a value's shape with patterns. Each matching clause can bind parts of a value and returns its expression as the result.",
        behavior:"The tuple {:ok, 42} is compared with clauses in order. The first tuple pattern matches, binding 42 to value, and the case expression evaluates to 42. The error clause is not evaluated.",
        useTradeoff:"Tagged tuples make success and expected failure visible at a call boundary. case is concise for a few outcomes; for a large pipeline, with can make sequencing clearer. A broad catch-all clause may conceal an unexpected shape.",
        walkthrough:["Input: the case receives {:ok, 42}.","The {:ok, value} pattern matches and binds 42; Elixir returns that clause's value.","Output: the case expression evaluates to 42. Passing {:error, :missing} instead selects the error clause and returns :missing."],
        misconception:"case does not catch arbitrary exceptions. It only matches the value; an unmatched value raises CaseClauseError, which is a useful signal that a case was incomplete.",
        boundary:"Test every expected tag and decide what to do with unexpected tags. Do not use rescue for normal missing data; encode expected outcomes in return values so callers can handle them directly.",
        connection:"Lesson 1 introduced matching and binding. Lesson 3 applies Enum to collections; later result handling, validation, and process messages use tagged tuples to distinguish states.",
        requirements:["Handle {:ok, value} and {:error, reason} from a lookup using case.","Return a user-facing message for expected failure and avoid crashing on any documented result."],
        hints:["Keep the tags distinct and bind only the payload inside each pattern.","Add a deliberate catch-all only if the domain defines what unknown tags mean."],
        checks:["Success returns or reports the payload; error reports the reason.","Every result shape promised by the lookup contract has a clause."]
      },
      {
        mentalModel:"Enum treats a collection as a sequence of values to visit and transform. filter asks whether each value should remain and returns a new list of those that pass.",
        behavior:"Enum.filter traverses scores in order, calls the anonymous predicate for each score, and retains values whose comparison is true. It eagerly returns a new list; the original immutable list remains unchanged.",
        useTradeoff:"Enum is expressive for finite collections and eager results are easy to inspect. For large or infinite streams, Stream builds lazy transformations that run as values are consumed, though laziness complicates when work and failures occur.",
        walkthrough:["Input: scores is [70, 90, 55] and the predicate threshold is 60.","The predicate returns true for 70, true for 90, and false for 55.","Output: passing is [70, 90]; scores is still [70, 90, 55]."],
        misconception:"filter does not change each retained value; map transforms values. Enum.filter is eager and will traverse the collection immediately.",
        boundary:"An empty list returns an empty list. If records contain missing or nonnumeric scores, comparison may fail; validate shape before filtering. Avoid repeated full traversals of large data when one reduce can answer the same question.",
        connection:"The immutable pattern in lesson 1 and case choices in lesson 2 feed into collection pipelines. Later project checkpoints combine filter/map/reduce with explicit validation and tests.",
        requirements:["Filter validated learner records to passing results and calculate the count.","Preserve the original collection and define behavior for an empty input."],
        hints:["Use Enum.filter for selection and Enum.count or length for a small resulting list.","Use pattern matching or guards to validate record shape before numeric comparison."],
        checks:["Only passing valid records remain and the input list is unchanged.","Empty input produces zero passing learners without an exception."]
      }
    ],
    fsharp: [
      {
        mentalModel:"let gives a value a name. F# defaults to immutable bindings, so later code describes new values instead of changing this one in place.",
        behavior:"The compiler infers course as string and count as int. printfn checks that %s receives a string and %d an integer, formats them, and writes a newline. The formatting contract is checked by F# rather than left to a runtime format-string guess.",
        useTradeoff:"Immutable values make state changes explicit and suit F#'s functional style. Use mutable only when a measured, local update is clearer. Format strings are concise for fixed output; structured logging is better for searchable production data.",
        walkthrough:["Input: course is F# and count is 3.","printfn validates the placeholders against the arguments, substitutes the values, and sends one line to standard output.","Output: F#: 3 and a newline. Changing count to a string while keeping %d is rejected by type checking."],
        misconception:"let is not a command that prints or mutates the name. Type inference still creates a static type; it does not make values dynamically typed.",
        boundary:"Integer values have finite bounds and arithmetic needs domain limits for production. Format placeholders must agree with argument types. Public APIs can benefit from explicit type annotations even when local inference succeeds.",
        connection:"Lesson 2 passes values through functions. Lesson 3 uses match to choose an expression; later records, unions, and tests build on inferred types and immutable data.",
        requirements:["Bind a course name and count, then format them with printfn.","Create a second output with a deliberately mismatched format and read the compiler diagnostic."],
        hints:["Use %s for string and %d for int in this example.","Keep names lower-case and let the compiler infer local types."],
        checks:["The output contains both values in the intended order.","A type/format mismatch is caught before the program runs."]
      },
      {
        mentalModel:"An F# function is itself a value: it accepts an argument and evaluates to a result. The compiler can infer a function type from operations and how its result is used.",
        behavior:"The multiplication operator and integer literal lead the compiler to infer an integer-oriented function for this example. Calling double 4 supplies the argument without parentheses and evaluates the body to 8; result then names that returned value.",
        useTradeoff:"Small functions are easy to compose and test. Add explicit type annotations when inference is ambiguous or when a public boundary should be documented. Units of measure can prevent mixing quantities such as minutes and seconds in larger F# programs.",
        walkthrough:["Input: double receives 4.","The function evaluates value * 2 and returns 8; F# application is written as double 4.","Output: result is 8. The function has no print side effect, so the value appears only if the caller displays it."],
        misconception:"A function call in F# is commonly written with spaces, not Java-style parentheses. Type inference does not mean every possible numeric type is accepted automatically.",
        boundary:"Multiplication can overflow its chosen integer type. The example uses a fixed inferred type; a public conversion API should state units and limits, and a pure function should not silently depend on external mutable state.",
        connection:"Lesson 1 introduced inferred immutable values. Lesson 3 branches using a match expression; later tasks use functions to isolate logic for Expecto tests and adapter-based applications.",
        requirements:["Write minutesToSeconds and call it for zero and several positive inputs.","Document the expected integer range and keep output formatting outside the conversion function."],
        hints:["Use a simple multiplication by 60 and let the function return the expression.","Add an explicit parameter type if the compiler's inferred signature is unclear to a reader."],
        checks:["0 maps to 0, 1 maps to 60, and 5 maps to 300.","The helper is pure and callers can test its return value without capturing console output."]
      },
      {
        mentalModel:"match inspects a value's shape or range and returns the expression from the first matching branch. Patterns make accepted cases visible in one place.",
        behavior:"The score is matched against the inclusive range 90..100, then 0..89, then the wildcard. F# evaluates the selected branch's string and binds that result to label. The wildcard makes this expression exhaustive to the compiler.",
        useTradeoff:"match is useful for domain rules with clear cases and for unions later in the course. A wildcard prevents a non-exhaustive warning but can hide new cases; explicit patterns are better when the domain should be closed and compiler-checked.",
        walkthrough:["Input: score is 90.","The first pattern includes both 90 and 100, so the expression returns high without examining the next case.","Output: label is high. Scores 0 and 89 return review; -1 and 101 return invalid."],
        misconception:"The wildcard means any unmatched value, not necessarily an invalid input. A match expression returns a value; it does not merely jump to a statement block.",
        boundary:"Test both endpoints and outside values. For a real score, negative values and values above 100 may need a validation error rather than a display label. F# can warn about incomplete matches when no catch-all hides them.",
        connection:"The function from lesson 2 can return this label, and lesson 1's let binding stores it. Later discriminated unions make state cases explicit and safer than broad wildcard handling.",
        requirements:["Classify a score into high, review, or invalid with match.","Add checks for each endpoint and explain the wildcard case."],
        hints:["Use inclusive ranges 90..100 and 0..89.","Use an explicit error result instead of a wildcard if the caller must distinguish invalid input."],
        checks:["0, 89, 90, 100, -1, and 101 select the intended cases.","Each branch returns the same type and invalid data is not mislabeled as valid."]
      }
    ],
    objectivec: [
      {
        mentalModel:"Objective-C method calls are messages: a receiver object and selector name identify behavior to request. Square brackets make the receiver and message visible; C functions use ordinary call syntax.",
        behavior:"@\"Jo\" creates an NSString literal and name is an object pointer. NSLog receives a format string and arguments; %@ asks Foundation to format an Objective-C object. At runtime, method dispatch finds the receiver's implementation. NSLog adds system-specific diagnostic prefixes, so only the message content is stable here.",
        useTradeoff:"Messages support dynamic dispatch and framework APIs, while C functions suit plain functions that do not need object dispatch. %@ is appropriate for Objective-C objects, not arbitrary C pointers. Logging is useful during development but must not expose private values in production.",
        walkthrough:["Input: name points to the string object Jo.","NSLog sees %@ and asks the object to provide its description for the formatted message.","Output: the log contains Hello, Jo plus environment-specific timestamp/process information."],
        misconception:"The selector names a method but is not the method implementation itself. Sending a message is different from calling a C function, even if both look like calls at a glance.",
        boundary:"NSString length counts UTF-16 code units, not user-perceived grapheme clusters; an emoji or composed character can occupy a surprising length. A nil receiver often tolerates a message but should not be used to skip required input validation.",
        connection:"Lesson 2 declares properties that generate accessor messages. Lesson 3 explores nil receivers; later ARC, protocols, and the Foundation library capstone build on message dispatch and ownership.",
        requirements:["Create a string and log its contents and length.","Try ASCII text, an accented character, and an emoji; explain the length result."],
        hints:["Use %@ for NSString and %lu with an explicit unsigned-long cast for length in NSLog formats.","Build and run in a Foundation-capable Objective-C toolchain; this course itself is walkthrough-only."],
        checks:["The message contains the expected text.","The learner distinguishes UTF-16 code-unit length from visible character count and avoids logging secrets."]
      },
      {
        mentalModel:"A property is a declared way to read or write object state. Its name describes the API; the compiler can synthesize accessor methods that callers use through messages.",
        behavior:"The interface declares Learner as a subclass of NSObject and declares a name property. copy means the setter stores a copied value, preventing a caller's mutable string from later changing the learner's stored name. The interface is only the contract; an implementation file and build target define the complete class.",
        useTradeoff:"copy is often right for NSString properties exposed to callers because it protects value-like expectations. nonatomic avoids synchronization overhead for property access, but it does not make compound state thread-safe. Choose strong, weak, or copy according to ownership semantics.",
        walkthrough:["Input: a mutable string contains Sam, then is assigned to the name property.","The synthesized setter copies the source string, so Learner owns an independent string value.","Output: changing the original mutable string to Pat leaves the learner's copied name as Sam."],
        misconception:"A property declaration is not a complete class implementation and does not make all mutations thread-safe. The copy attribute is different from retaining the same mutable object reference.",
        boundary:"Under ARC, avoid unsafe object ownership attributes unless required by a documented lifetime contract. Add nullability, validation, and thread-safety requirements when exposing a public API; nonatomic alone is not a lock.",
        connection:"Message syntax from lesson 1 calls the property's accessors. Lesson 3 handles a nil model reference; later ARC and protocol lessons make ownership and dependency boundaries explicit in the capstone library.",
        requirements:["Declare a Learner model with identifier and copied name properties.","Create a mutable source string, assign it, mutate the source, and verify the model retains its original value."],
        hints:["Use @interface for the declaration and implement/instantiate the class in a Foundation project.","Use copy for NSString values that should behave like independent values."],
        checks:["The interface exposes the intended properties and the project compiles with the correct Foundation headers.","Mutating the source does not mutate the copied property value."]
      },
      {
        mentalModel:"nil means there is no object pointer here. Objective-C lets many messages to nil return a zero-like value, but that convenience does not decide whether missing data is acceptable.",
        behavior:"learner is nil. The runtime does not invoke a real name getter; the object-returning message result is nil, which is assigned to name. Similar nil messages returning scalar values yield zero-like results, so code can continue without an exception.",
        useTradeoff:"Nil messaging can simplify optional lookup chains, but explicit checks make required dependencies and validation failures visible. Use nullable API contracts and deliberate fallback/error handling instead of relying on a silent nil result.",
        walkthrough:["Input: learner has the value nil.","The program sends the name message. No Learner instance receives it, so no getter implementation runs.","Output: name is nil. If the learner was required, the program must report or recover from that missing state rather than treating it as a valid name."],
        misconception:"nil is not the same object as NSNull, which is a real object used to represent null inside some collections. A nil message's zero-like result does not mean the requested operation succeeded.",
        boundary:"The zero-like behavior is not a general replacement for checking pointers; C pointers and certain struct-return cases have different rules. Test required and optional values separately, and do not assume missing numeric data is a valid zero.",
        connection:"Lesson 1 introduced messages and lesson 2 properties. The later nullability, protocol, and Foundation-library lessons define which messages may receive nil and how callers report absence safely.",
        requirements:["Handle an optional learner by producing a deliberate fallback name.","For a required learner, return or report an explicit validation failure instead of silently continuing."],
        hints:["Check the receiver before dereferencing required state.","Represent absence distinctly from an empty string or a numeric zero."],
        checks:["Optional absence follows the documented fallback.","Required absence produces a clear error path; the program does not mistake nil for successful data."]
      }
    ]
  };

  const intermediateDepthNotes = {
    html: [
      {
        mentalModel:"Landmarks are named regions in a page map. Sections group related material; article signals a piece that can still make sense when separated from its surroundings.",
        behavior:"The browser keeps these elements in the same document tree as divs, but exposes their semantics through accessibility APIs and navigation shortcuts. main identifies the page's primary content; nav names a navigation region; article marks independently meaningful content.",
        useTradeoff:"Semantic landmarks help people jump around long pages and help maintainers understand structure. Use article only for self-contained content and section for a titled thematic group; div remains useful when a neutral wrapper is all that is needed.",
        walkthrough:["Input: a header contains a site link, nav contains an anchor to #map, and main has id=map around an article with a heading.","The parser resolves the landmarks and the fragment navigation target to the main element.","Output: assistive technology can expose header, named navigation, main, and article regions, and activating Map moves to the existing main target."],
        misconception:"Choosing article does not create a visual card and adding a landmark does not make its contents accessible automatically. Semantics describe purpose; CSS determines appearance.",
        boundary:"A page should normally have one main landmark. Multiple nav regions need distinct accessible names. Article can be nested when each item is independently meaningful; overusing landmarks creates navigation noise.",
        connection:"Headings and lists from the beginner stage give these regions an outline. The next lesson labels form controls; the field-guide capstone combines landmarks, navigation, forms, and keyboard checks.",
        requirements:["Replace generic wrappers with header, nav, main, and article only where each matches the content role.","Give two navigation regions distinct labels and ensure every fragment target exists."],
        hints:["Ask whether an article could be reused or understood outside this page.","Inspect the browser accessibility tree and test landmark navigation with a keyboard or screen reader."],
        checks:["There is one primary main region and every nav landmark has a useful name.","Headings remain nested meaningfully and all in-page links reach an existing target."]
      },
      {
        mentalModel:"A label gives a form control a durable name and a larger click target. A form field's id connects that label in the document; its name identifies the value in submitted form data.",
        behavior:"The browser associates label[for=email] with input[id=email]. Activating the label focuses the input. type=email and required add browser constraint checks during submission, but the submitted field is named email because of name=email.",
        useTradeoff:"Native controls provide keyboard behavior, mobile keyboards, and built-in validation with little code. Custom controls can fit unusual interactions, but require recreating semantics and behavior; a placeholder is an example hint, not a persistent label.",
        walkthrough:["Input: a user submits an empty required email input.","The browser checks required and email constraints before normal form submission and focuses the invalid control.","Output: the browser blocks that submission and announces a validation message. A crafted request can bypass this check, so the server must validate too."],
        misconception:"id connects elements in the page; name is the submitted key. A placeholder does not replace a label, and browser validation is not a security boundary.",
        boundary:"Duplicate ids can associate labels incorrectly. Ensure errors are visible, connected to the field, and announced. Validate values on the server, normalize cautiously, and collect only data needed for the stated purpose.",
        connection:"The landmark lesson gives the form a named page region. Later accessibility and secure-data lessons cover error messages, server validation, privacy, and form handling in the field-guide capstone.",
        requirements:["Build a contact form with matching label/id pairs, meaningful name attributes, and suitable native input types.","Show an understandable error for invalid submission and document the server-side validation rule."],
        hints:["Click each label to verify it focuses its intended control.","Test empty, malformed, and valid values with browser validation both enabled and bypassed."],
        checks:["Every field has a persistent accessible name and submitted key.","The browser offers useful feedback, while the requirements still call for server validation and safe handling."]
      },
      {
        mentalModel:"An anchor describes a destination a person can navigate to. A link element in head describes a resource relationship for the document, such as the stylesheet the browser should load.",
        behavior:"The browser resolves href relative to the document's base URL. For link rel=stylesheet it fetches and parses CSS; for an anchor it exposes an interactive destination and navigates when activated. A leading slash resolves from the site's origin root.",
        useTradeoff:"Use anchors for navigation and buttons for actions that change or submit state. Use link for document resources. Clear link text describes the destination; a URL that works at the home page can fail on a nested route if it was intended to be root-relative.",
        walkthrough:["Input: site.css is a relative resource URL and /lessons is a root-relative destination.","The browser requests site.css relative to the current document path and applies it if loading succeeds.","Output: the anchor navigates to the lessons route; if site.css is missing or resolves from the wrong nested directory, the page remains unstyled."],
        misconception:"The word link in HTML names two different element roles: link in head relates a resource, while a is the interactive navigation element. A button should not be styled into a link when its behavior is an action.",
        boundary:"Check status codes and direct deep-link loading, not only clicks from the home page. External destinations and new tabs need clear context; avoid embedding secrets or sensitive identifiers in URLs because URLs can be logged and shared.",
        connection:"The document structure and form lessons provide content and interaction for this navigation. The capstone later tests deep routes, loaded assets, clear link purpose, and deployment paths.",
        requirements:["Link a stylesheet and create clear links to a local page, an in-page section, and an external resource.","Verify each target from a nested route and provide an intentional missing-destination state."],
        hints:["Use a relative URL only when it should be relative to the current directory; use a leading slash for a site-root path.","Open developer tools' Network panel to locate a failed resource."],
        checks:["The stylesheet loads from the intended path and the navigation link reaches its destination directly.","Link text gives useful destination context and no sensitive value is placed in a URL."]
      }
    ],
    css: [
      {
        mentalModel:"Flexbox lays out children along one main axis and aligns them on a cross axis. With the default row direction, main means horizontal and cross means vertical, but changing flex-direction changes those axes.",
        behavior:"display:flex makes .toolbar a flex container. The browser sizes its children, distributes remaining main-axis space with space-between, aligns them across the cross axis with center, and inserts a one-rem gap. The default flex-wrap is nowrap, so children can still overflow.",
        useTradeoff:"Flexbox suits one-dimensional toolbars and rows of controls. Grid is clearer for a two-dimensional page layout. space-between pushes edge items apart and can create large gaps; gap with a deliberate justify-content value is more predictable for compact groups.",
        walkthrough:["Input: a toolbar has a title and two controls, and its container is wide enough for all three.","The browser places them in a row, distributes free space between them, vertically centers them, and adds the declared gap.","Output: controls align in one row at desktop width. A long translated label may force overflow unless wrapping or shrinking behavior is designed."],
        misconception:"align-items affects the cross axis, while justify-content affects the main axis; those axes are not always horizontal/vertical. Flexbox does not automatically wrap children.",
        boundary:"Test longer text, zoom, RTL content, and narrow widths. Avoid CSS order changes that make visual order disagree with keyboard/document order. Set min-width:0 on a flex child only when shrinking below min-content is appropriate.",
        connection:"The selector and box-model lessons explain which elements and dimensions Flexbox receives. The next lesson uses Grid for two-dimensional placement; the responsive lesson adapts both systems in the capstone.",
        requirements:["Build a toolbar with a title and two controls that remain usable at narrow widths.","Preserve a meaningful visual and keyboard order; allow wrapping when the items cannot fit."],
        hints:["Try flex-wrap: wrap and a useful gap before imposing fixed widths.","Inspect the main/cross axis again if flex-direction changes."],
        checks:["At wide width, the title and controls are aligned without arbitrary spacer elements.","At narrow width and with long labels, controls remain reachable with no page-level horizontal overflow."]
      },
      {
        mentalModel:"Grid defines row and column tracks, then places children into cells. An fr unit shares leftover space after intrinsic and minimum sizing constraints have been considered.",
        behavior:"The two tracks are constrained by minmax: the first may shrink to zero and then receives a 2fr share, while the second must be at least 14rem and receives a 1fr share. The browser subtracts the gap and track minimums before distributing remaining space.",
        useTradeoff:"Grid is useful when rows and columns need coordinated placement. Flexbox is simpler for a one-axis toolbar. A fixed minimum such as 14rem prevents a sidebar from becoming unusable but can force a narrow viewport wider than the available space.",
        walkthrough:["Input: the container has two children and enough width for the 14rem sidebar plus the gap.","The browser reserves the sidebar minimum, accounts for the gap, then assigns about twice as much remaining flexible width to the first track as the second.","Output: article and navigation sit in two columns. If the container is too narrow for the minimums, the grid overflows unless a responsive rule changes the tracks."],
        misconception:"1fr does not always mean exactly an equal share of the visible width; min-content contributions and fixed minima affect track sizing. A minmax(0, 1fr) can allow shrinking that bare 1fr may not.",
        boundary:"Long URLs, code blocks, and unbreakable content can exceed intrinsic minimums. Use overflow handling intentionally and test zoomed/narrow layouts. A mobile one-column rule may be better than reducing text to unreadable widths.",
        connection:"Flexbox from lesson 1 handles single-axis alignment. This Grid lesson builds the page shell; the next media-query lesson chooses a one-column layout when space or user preference requires it.",
        requirements:["Build an article/sidebar grid with a useful minimum sidebar width and a one-column narrow layout.","Make a long unbroken URL and a code sample remain accessible without widening the entire page."],
        hints:["Use minmax(0, 2fr) for a flexible article track and consider min-width:0 on children.","Change tracks at a content-driven breakpoint rather than guessing device models."],
        checks:["The desktop layout gives the article more flexible space while retaining a readable sidebar.","At narrow widths, content stacks and long tokens do not create page-level horizontal scrolling."]
      },
      {
        mentalModel:"A media query is a conditional gate around declarations. The browser applies those declarations only while the environment condition matches, then reevaluates as the viewport or user preference changes.",
        behavior:"The base rule creates two equal columns. At a viewport no wider than 42rem, the media condition matches and the later one-column declaration wins through the cascade. Zoom changes the effective CSS viewport and can make that condition match sooner.",
        useTradeoff:"Responsive rules adapt to available space, not a fixed list of device names. A breakpoint should be chosen where the content stops working. Add preference queries such as reduced motion when animation should respond to user settings.",
        walkthrough:["Input: a viewport is 60rem wide, so max-width:42rem is false.","The browser keeps two columns. Shrink the viewport to 40rem and the condition becomes true; the later rule sets one column.","Output: the layout changes without reloading. A viewport exactly 42rem also matches because max-width is inclusive."],
        misconception:"A media query does not detect a specific phone model, and a single breakpoint does not guarantee every intermediate size works. CSS queries can reflect preferences as well as dimensions.",
        boundary:"Test just below, at, and above the breakpoint and at 200% zoom. Do not remove essential information for reduced-motion users; remove or reduce motion while retaining clear status. Prefer content-driven breakpoints and avoid excessive override layers.",
        connection:"Flexbox and Grid from the prior lessons provide the layout choices being switched. Later accessibility and performance topics add preference queries; the field-guide capstone checks mobile, zoom, and reduced-motion behavior.",
        requirements:["Make a two-column layout switch to one column when its content becomes cramped.","Add a reduced-motion rule for decorative movement without removing essential state information."],
        hints:["Check the layout around the breakpoint instead of targeting a named device.","Use prefers-reduced-motion: reduce and test the rule in developer tools or OS settings."],
        checks:["Columns change at the intended inclusive threshold and remain readable around it.","Reduced motion removes decorative animation while focus, loading, or error state remains perceivable."]
      }
    ],
    bash: [
      {
        mentalModel:"Every command ends with a numeric status: zero means success by convention and nonzero communicates some kind of failure or alternate result. An if command checks that status directly.",
        behavior:"grep -q returns 0 when it finds ERROR, 1 when it finds no match, and typically 2 for an error. The shown if treats every nonzero result as the else branch, so an unreadable or missing file can be misreported as No errors.",
        useTradeoff:"Using if command is clearer than checking a stale $? value. Exit statuses are compact, but their meaning is command-specific; inspect documentation and distinguish expected no-match from operational failures when accuracy matters.",
        walkthrough:["Input: app.log contains ERROR, so grep -q returns status 0 and produces no standard output.","Bash sees the zero status and executes the first branch, printing Errors found.","Output: a file with no match returns 1 and reaches else; a read failure also reaches else unless the script distinguishes status 1 from status 2."],
        misconception:"A nonzero status does not always mean the same kind of failure. For grep, no match is a normal status distinct from an unreadable-file error.",
        boundary:"The sample intentionally shows the status branch but its simple else conflates no match and I/O error. Capture $? immediately in else and case on 1 versus other values; quote paths and never treat unreadable data as a clean scan.",
        connection:"Beginner quoting and path lessons protect grep's arguments; this lesson interprets its status. Later pipeline and function lessons build reliable scripts for the course project's log and file checks.",
        requirements:["Handle grep match, no match, and unreadable/missing-file outcomes separately.","Use a temporary test file and return nonzero when scanning could not be completed."],
        hints:["Capture the status inside else before running another command.","Use case for 1 (no match) and a separate error path for other nonzero statuses."],
        checks:["A matching line reports an error finding; a readable file with no match reports cleanly.","A missing or unreadable file is reported as a scan failure, not as No errors."]
      },
      {
        mentalModel:"A pipeline connects streams: stdout from one command becomes stdin for the next. It composes small transformations without writing an intermediate file.",
        behavior:"printf emits three newline-terminated records. sort orders them, then uniq -c counts adjacent equal records, producing counts for apple and pear. By default Bash gives the pipeline the final command's status; earlier failures can be hidden unless pipefail is enabled.",
        useTradeoff:"Pipelines are concise for record transformations and avoid manual loops. They can obscure which stage failed and may buffer or sort large inputs. Enable pipefail for failure-sensitive scripts and keep diagnostics on stderr so they do not corrupt data streams.",
        walkthrough:["Input: pear, apple, pear are written as three separate lines.","sort reorders them to apple, pear, pear; uniq -c sees adjacent groups and counts them.","Output: counts are one apple and two pear. If printf or sort fails, uniq may still succeed and mask the earlier status without pipefail."],
        misconception:"A pipe carries stdout, not stderr. uniq counts adjacent equal lines, so it needs sorted or already-grouped input to count all duplicates together.",
        boundary:"Empty input is valid and yields no counts; unreadable files and failed upstream commands are not the same as an empty dataset. Sorting uses locale rules and may consume memory for large input.",
        connection:"The prior lesson interprets a single command's status; this lesson chains statuses and streams. The next function lesson wraps a validated pipeline; later project checkpoints add diagnostics and safe file handling.",
        requirements:["Count duplicate records in a text file while preserving errors on stderr.","Report empty input separately from a read failure."],
        hints:["Try set -o pipefail and redirect diagnostic text to stderr.","Use sort before uniq -c unless the input is already grouped."],
        checks:["Two pear records count as 2 and one apple record counts as 1.","A missing file causes a nonzero pipeline status instead of a false empty report."]
      },
      {
        mentalModel:"A function creates a reusable command boundary. Positional parameters carry arguments in, local names prevent accidental global changes, stdout carries returned text, and the exit status reports success or failure.",
        behavior:"greet receives its first argument as $1, copies it to local name, and printf expands the quoted value as one argument. Calling with Sam Lee passes one argument because the caller quoted it. A Bash return value is a status from 0 to 255, not arbitrary text.",
        useTradeoff:"Functions reduce repetition and make validation reusable. Use local variables and quote \"$@\" when forwarding every argument. Return status for success/failure and print or use command substitution for data; avoid eval or unquoted expansion on user input.",
        walkthrough:["Input: greet 'Sam Lee' sends one positional argument containing a space.","The function stores $1 in local name and printf emits the greeting; after it returns, name is out of local scope.","Output: Hello, Sam Lee. If the function is called with no argument, $1 is empty unless the function validates $# first."],
        misconception:"return 42 does not return the text 42; it sets an exit status. Text is written to stdout, while status communicates whether the operation succeeded.",
        boundary:"Check missing and empty arguments distinctly if the task needs that distinction. A directory may contain unsafe names; quote expansions, use -- where supported before path arguments, and do not run destructive commands before validation.",
        connection:"Quoting and path state from the beginner stage protect function arguments; status and pipeline lessons provide the reporting conventions. Later Bash project work can split validation, processing, and reporting into tested helpers.",
        requirements:["Write a function that requires an existing directory and prints a summary for that directory.","Return nonzero for missing, empty, or invalid paths and do not treat path text as shell code."],
        hints:["Check argument count with $# and use local directory=$1.","Quote the path in tests and commands, and keep the function's status separate from its printed summary."],
        checks:["A quoted path with spaces is handled as one argument.","Missing and nonexistent directories fail clearly without reading or modifying unrelated paths."]
      }
    ],
    powershell: [
      {
        mentalModel:"A function parameter is a named input slot. PowerShell's parameter binder converts compatible caller values to the declared type before the function body runs.",
        behavior:"The call Get-Double -Value '4' can bind the string to an Int32 parameter and then multiply to produce integer 8. An incompatible string fails during binding/conversion. The expression result enters the success output stream, which PowerShell callers can capture as an object.",
        useTradeoff:"Typed parameters document intent and reject some bad inputs early. Type conversion is not complete domain validation: an Int32 of -5 still binds. Add ValidateRange or explicit checks, and avoid accidental output because every uncaptured expression can become function output.",
        walkthrough:["Input: the caller supplies Value = '4'.","The binder converts it to Int32 4, the function multiplies by 2, and the result object is written to the success stream.","Output: a captured call returns integer 8. Value = 'many' fails conversion before the multiplication runs."],
        misconception:"PowerShell does not require an explicit return keyword for ordinary output, but return can exit the function. Any command that writes to the success stream may be included in the returned output collection.",
        boundary:"Zero and negative integers are type-correct but may violate the domain. PowerShell arithmetic can promote types on overflow, so do not assume an Int32 result for every magnitude. Never invoke user input as code to bypass type validation.",
        connection:"The beginner pipeline lesson explains that outputs are objects; this lesson controls which objects a function emits. Error handling and modules follow, and the project grows from a validated command into reusable tooling.",
        requirements:["Add a positive-count constraint to Get-Double and reject zero/negative input with a clear error.","Ensure the function emits only the intended numeric result."],
        hints:["Try a ValidateRange attribute or explicit parameter validation.","Capture output with a variable and inspect both its value and runtime type."],
        checks:["A valid positive input returns a numeric doubled value.","Zero, negative, and nonnumeric inputs fail deliberately without extra success-stream objects."]
      },
      {
        mentalModel:"try/catch handles terminating errors: failures that stop normal execution at that point. Many PowerShell cmdlets report nonterminating errors and continue unless asked to stop.",
        behavior:"Get-Content may emit a nonterminating error for a missing path, so try/catch may not run as expected by default. -ErrorAction Stop promotes that command's nonterminating error to a terminating one and transfers control to catch. The example records only the exception type for verbose diagnostics, then throws a generic message so the caller sees failure without the path.",
        useTradeoff:"Use -ErrorAction Stop around operations whose failure must abort the current action. Catch only errors you can recover from or explain; rethrow or return failure when work did not succeed. A broad catch that prints a warning and continues can make a broken job look successful.",
        walkthrough:["Input: path points to a file that does not exist.","Get-Content attempts the read; -ErrorAction Stop makes the missing-file error terminating, so normal statements in try are skipped.","Output: catch throws a generic failure so the caller cannot mistake it for success. Verbose mode reports only the exception type; the full path stays out of the user-facing error."],
        misconception:"try/catch does not catch every diagnostic automatically. A nonterminating error can be written while subsequent statements continue; error details may include paths or private data.",
        boundary:"Avoid exposing full paths, tokens, or private exception details in learner-facing output. Test missing, empty, permission-denied, and malformed-content cases; recovery should preserve the original failure context.",
        connection:"Typed function inputs from lesson 1 define expected path values. This lesson makes file operations fail visibly; the module lesson packages reusable commands and tests them in a clean session.",
        requirements:["Read a file with a terminating-error policy and report expected missing-file failure.","Make the caller distinguish a successful read from a failure instead of continuing as if it succeeded."],
        hints:["Use -LiteralPath for a path that should not interpret wildcard characters.","Use throw or return an explicit result when a failure must affect the caller's control flow."],
        checks:["A valid file produces content; a missing file enters the intended error path.","A failed read cannot be mistaken for successful empty content, and output does not leak sensitive exception details."]
      },
      {
        mentalModel:"A module is a loadable package of commands. Importing it evaluates module initialization code and exposes selected functions, so loading has both a namespace effect and possible side effects.",
        behavior:"Export-ModuleMember controls which function names are public from a script module. Import-Module resolves CourseTools.psm1 and loads it into the session; top-level statements in that file run during import. A manifest can add version, dependency, and export metadata.",
        useTradeoff:"Modules group related commands and support reuse/versioning. Keep imports quiet and predictable; defer file/network work until a command is called. Use a manifest for a distributed module, while a script module may be enough for a small local tool.",
        walkthrough:["Input: save Get-Double, Get-InternalLabel, and Export-ModuleMember in CourseTools.psm1; save the separate import and call in Consumer.ps1.","Import-Module resolves the path from $PSScriptRoot, loads the module, and exposes only Get-Double to the consumer.","Output: Get-Double 4 emits 8; Get-InternalLabel is not exported. Any top-level module initialization still runs during import."],
        misconception:"Export-ModuleMember does not prevent top-level code from running. Importing is not a sandbox and module search paths should not be trusted blindly.",
        boundary:"Use a clear module path or controlled PSModulePath, inspect dependencies, and avoid writing secrets or changing global state on import. Test imports from another working directory and a clean session.",
        connection:"Typed functions and explicit error handling from the earlier lessons become the module's public contract. Later tests and deployment checkpoints validate module versioning, dependency behavior, and safe installation.",
        requirements:["Create a script module with one exported command and one private helper.","Keep import-time code declarative; perform file or network work only when a command is invoked."],
        hints:["Use $PSScriptRoot to locate bundled resources relative to the module file.","Test Import-Module -Force in a new session, then inspect Get-Command -Module."],
        checks:["Only the public command is visible to a consumer.","Import works from another directory and creates no unexpected files, network calls, or global state changes."]
      }
    ],
    kotlin: [
      {
        mentalModel:"map describes how to turn every element into a new value; filter describes which original elements to keep. Lambdas supply the transformation or yes/no rule.",
        behavior:"listOf creates an immutable List of 1, 2, 3. map eagerly computes 2, 4, 6. filter then eagerly checks each transformed value and retains 4 and 6. The implicit it names the single lambda parameter, and each operation creates a result list rather than changing the source.",
        useTradeoff:"List transformations read clearly for finite collections. Each eager stage traverses and allocates, so a long pipeline on a very large input may use temporary memory. asSequence can defer work and fuse stages, but repeat traversal and terminal operations then affect when work runs.",
        walkthrough:["Input: [1, 2, 3].","map multiplies each value by 2, producing [2, 4, 6]; filter keeps values greater than 2.","Output: doubled is [4, 6], while the original list remains [1, 2, 3]."],
        misconception:"map transforms and preserves one output per input; filter selects and can reduce the number of items. Neither mutates this source List.",
        boundary:"Empty input produces an empty output. A predicate or transform can still throw, and an eager chain may allocate intermediate lists; use sequences only when laziness improves a measured workload.",
        connection:"The beginner stage introduced stable values and functions. The next lessons model result states and nullability; later project work uses collections for validated records and tests both empty and normal inputs.",
        requirements:["Transform a list of scores into percentages, then retain only passing results.","Keep the original source list and compare a list pipeline with a Sequence for a larger input."],
        hints:["Give the lambda a named parameter if it/it obscures the rule.","A Sequence needs a terminal operation such as toList before you can inspect its results."],
        checks:["For [40, 60, 80], doubling then filtering above 100 yields [120, 160].","Empty input remains empty and the source collection is unchanged."]
      },
      {
        mentalModel:"A sealed hierarchy is a closed family of alternatives. A value belongs to one state at a time and can carry data appropriate to that state.",
        behavior:"State has four direct alternatives: Loading, Empty, Ready(rows), and Failed(reason). render returns a separate label for each, and a when that handles each alternative is checked as exhaustive by the compiler. Ready(emptyList()) remains representable, so normalize it to Empty or enforce a nonempty invariant at the boundary. data object requires Kotlin 1.9+; earlier code can use object.",
        useTradeoff:"Sealed states prevent contradictory combinations such as isLoading=true and error!=null. Use a sealed type for a finite set of known states; use an open interface when external modules must add implementations. Do not collapse success-with-no-rows into failure.",
        walkthrough:["Input: render receives Ready(listOf('A')).","The when expression tests the runtime alternative, enters Ready, reads rows.size, and returns Ready: 1.","Loading returns Loading, Empty returns No results, and Failed returns the safe label Failed rather than exposing its raw reason.","Ready(emptyList()) is still constructible; convert empty data to Empty at the boundary if that state is required."],
        misconception:"Sealed does not mean immutable payloads or automatic validation. A List reference can still wrap mutable data, a Ready value may contain an empty list, and error payloads can contain sensitive details.",
        boundary:"A sealed hierarchy has module/package restrictions for direct subclasses; account for this when designing public libraries. Avoid leaking raw server exceptions in Failed messages, and test every case including empty success.",
        connection:"Collections from lesson 1 provide Ready's rows; lesson 3's nullable types distinguish absent data. Later architecture and capstone work represent loading, empty, success, and failure without independent booleans.",
        requirements:["Define loading, ready, empty, and failure states as a sealed model and render each state.","Use exhaustive when and keep an empty successful result distinct from an error."],
        hints:["Keep Empty as a distinct successful outcome; normalize empty lists to it at the boundary if the application uses that state.","Compile under Kotlin 1.9+ for data object, or use object for older toolchains."],
        checks:["The compiler reports exhaustive when handling, and all four states render intentionally.","An empty list is not presented as a network failure and error text is sanitized for users."]
      },
      {
        mentalModel:"A nullable type makes absence part of the type. A safe call performs work only when the receiver exists; Elvis chooses a fallback when the left side is null.",
        behavior:"nickname has type String?. If it is non-null, uppercase() produces a String; if it is null, the safe call produces null. The Elvis operator then selects GUEST, so label has a non-null String type.",
        useTradeoff:"Nullable types force a caller to consider absence and avoid many accidental null dereferences. Use a domain-specific fallback only when it is honest; otherwise return a visible missing state. Avoid !! because it converts uncertainty into a runtime exception.",
        walkthrough:["Input: nickname is 'kai'.","The safe-call receiver exists, so uppercase produces 'KAI'; Elvis sees a non-null result and keeps it.","Output: label is KAI. If nickname is null, the safe call yields null and label becomes GUEST; empty text remains empty unless normalized separately."],
        misconception:"Null, empty string, and whitespace are three different states. A safe call handles null; it does not trim text or reject blank values.",
        boundary:"Test null, empty, whitespace, and unexpected input separately. For locale-sensitive display, choose an explicit locale-aware transformation where required; never assume a fallback is safe for identity or authorization decisions.",
        connection:"The sealed-state lesson models larger outcomes; this lesson handles optional fields inside them. Later parsing and security work distinguish missing values from invalid values and validate external data before use.",
        requirements:["Format an optional nickname; trim it and use a fallback for null or blank text.","Do not force-unwrap and add tests for absent, empty, and whitespace-only strings."],
        hints:["Use isNullOrBlank to treat null and whitespace as one display fallback if that is the product rule.","Bind the cleaned value once so later formatting does not repeat validation."],
        checks:["A normal nickname is uppercased, while null/blank values use the documented fallback.","No test path uses !! or confuses the missing state with a real empty display name."]
      }
    ],
    swift: [
      {
        mentalModel:"An Optional is an explicit choice: some value or no value (nil). if let combines a presence check with a new nonoptional binding scoped to the successful branch.",
        behavior:"Swift checks account.email. If it is .some(String), email is bound to the contained String and lowercased() produces a new String; if nil, the else branch runs. The optional itself is not mutated by lowercasing.",
        useTradeoff:"Optional binding makes absence visible at the point of use and is safer than force-unwrapping. A default is appropriate only if it preserves meaning; for required data, return an error rather than silently inventing a value.",
        walkthrough:["Input: account.email is 'Kai@Example.com'.","if let unwraps the String into email and evaluates the true branch; lowercased returns a normalized copy for display/compare purposes.","Output: the console shows kai@example.com. With nil, the else branch prints No email; an empty string takes the present branch."],
        misconception:"An optional containing an empty string is not nil. lowercased does not validate that an email address is well-formed, and email normalization rules can be domain-specific.",
        boundary:"Force unwrap can trap when nil. Be cautious about normalization before identity comparison, and do not treat a present-but-invalid address as authenticated data. Keep private values out of logs.",
        connection:"Enums from the prior lesson model finite states; Optional is a standard enum-like type for a single present/absent value. Later protocol and error-handling work distinguishes expected absence from invalid input.",
        requirements:["Format an optional phone number only when it exists, and provide a deliberate missing-value message.","Treat nil, empty, and whitespace-only input as separate test cases before choosing the display policy."],
        hints:["Use if let to introduce an unwrapped local value.","Normalize whitespace only if the form contract says surrounding spaces are insignificant."],
        checks:["A present value uses the true branch and nil uses the fallback branch.","Empty and whitespace-only values follow an explicit rule without force-unwrapping."]
      },
      {
        mentalModel:"An enum with associated values is a sum type: one value chooses exactly one named case and carries only that case's payload.",
        behavior:"Status can be waiting, ready with an Item, or failed with a String reason. Pattern matching reveals which case is present and safely binds the payload. A switch over every case is checked for exhaustiveness.",
        useTradeoff:"Enums model finite states more safely than independent booleans or optional fields. Structs are better for records where all fields coexist. Use a dedicated error type instead of a raw String when callers must react to failure categories.",
        walkthrough:["Input: status is .ready(item).","A switch matches the ready case and binds item; the waiting and failed branches are skipped.","Output: the program can display the item's data. .ready is distinct from success with an empty collection if those states need different UI."],
        misconception:"The enum does not validate the associated Item or error string by itself. Cases are mutually exclusive, but their payloads may still be invalid or sensitive.",
        boundary:"Add an explicit empty-success case if it differs semantically from ready with zero items. Avoid displaying raw server reasons and test all cases when adding a new one; exhaustive switches help surface updates.",
        connection:"Optional binding from lesson 1 handles a single absent value. This lesson models multi-way application states; the next protocol lesson describes behavior shared across types, and the project capstone joins those models.",
        requirements:["Model loading, success with items, successful empty, and failure as enum cases.","Write an exhaustive switch that gives each state an intentional result."],
        hints:["Give success and failure associated values their own domain types where useful.","Use a struct to define Item before using it in the enum payload."],
        checks:["Each possible state has a distinct branch and adding one makes incomplete switches visible.","An empty success is not reported as an error, and raw failure details are not shown to end users."]
      },
      {
        mentalModel:"A protocol is a promise about operations a value supports, not a superclass or storage layout. Any type that satisfies the requirements can be used by code that depends on that promise.",
        behavior:"Searchable requires a readable String id. The extension supplies logID, and FeaturedArticle also defines a same-named method. A concrete FeaturedArticle value calls its own method; an any Searchable existential uses the extension implementation because logID is not a protocol requirement. The id property still uses protocol witness dispatch.",
        useTradeoff:"Protocols separate capability from concrete implementation and make fake dependencies easy to test. Keep requirements to stable behavior; overly broad protocols couple consumers. Add a method to the protocol if dynamic dispatch to each conformer's implementation is required.",
        walkthrough:["Input: FeaturedArticle conforms to Searchable with id='a-7' and defines its own logID.","A concrete FeaturedArticle call selects the type's method. Assigning that value to any Searchable erases the concrete type; logID is not a requirement, so the extension implementation is selected.","Output: the concrete call prints 'featured: a-7'; the existential call prints 'default: a-7'. To dynamically select each conformer's logger, declare logID as a protocol requirement."],
        misconception:"An extension method that is not a requirement is statically selected from the extension when used through a protocol existential. Protocol conformance also does not validate data from an external source.",
        boundary:"Explicit existential syntax using any was introduced in Swift 5.6 by SE-0335. Swift 6 language mode alone does not require explicit any universally; the ExistentialAny upcoming-feature flag can opt in to enforcement. Generic constraints can preserve static type information. Avoid logging secrets in default behavior. Test both value and reference conformers where ownership behavior differs.",
        connection:"The enum from lesson 2 describes state; protocols describe behavior available across different state/model types. Later repository and adapter work uses protocols to substitute test doubles in the capstone.",
        requirements:["Create two distinct Searchable model types and use a function that accepts the protocol contract.","Decide whether logID should be dynamically customized and declare it as a requirement if so."],
        hints:["Give each model its own id property and add conformance in the type declaration.","Compare behavior through the concrete value and through an any Searchable reference."],
        checks:["Both models satisfy the required id and can be consumed by shared code.","Tests demonstrate the intended dispatch behavior and do not log private identifiers unintentionally."]
      }
    ],
    dart: [
      {
        mentalModel:"A factory constructor is a named construction gateway. It can normalize or validate arguments before returning an instance, and it may return an existing instance or a subtype instead of always allocating directly.",
        behavior:"User.parse trims s and calls the private generative constructor User._ with the normalized String. In the current example, blank input still creates a User; a factory does not validate automatically just because it is a factory.",
        useTradeoff:"Factories can centralize parsing, caching, and construction policy. A normal constructor is simpler for already-valid values. If parsing can fail, decide whether to throw a FormatException, return a result type, or provide a nullable/tryParse API.",
        walkthrough:["Input: User.parse('  u-4  ').","trim creates 'u-4'; the factory calls the private constructor, which initializes final id.","Output: a User whose id is 'u-4'. User.parse('   ') currently produces an empty id unless validation is added."],
        misconception:"A factory is not automatically a validator and it does not necessarily create a fresh object. Its return contract should make normalization and failure behavior explicit.",
        boundary:"Reject whitespace-only identifiers and consider canonicalization, duplicate IDs, and Unicode normalization according to the domain. Do not use an unchecked external identifier as an authorization decision or file path.",
        connection:"Named parameters and collections from the beginner stage supply constructor inputs. Null safety and Futures follow; the progressive project can build validated domain objects before asynchronous storage.",
        requirements:["Make the constructor trim identifiers and reject blank values with a documented failure result.","Test whitespace, duplicate, and already-normalized IDs."],
        hints:["Use a private generative constructor for the validated representation.","Choose between FormatException and a tryParse/result design based on whether invalid input is exceptional."],
        checks:["' u-4 ' becomes 'u-4' and whitespace-only input is rejected.","Duplicate handling is explicit and no invalid ID is constructed silently."]
      },
      {
        mentalModel:"The question mark marks possible absence in the type. A safe access yields another nullable value, and ?? chooses a fallback only when that value is null.",
        behavior:"The map lookup returns dynamic data, which is first stored as Object?. The type test accepts null or String; another value throws a deliberate FormatException before display. The safe call uppercases a present nickname and ?? supplies GUEST only for absence.",
        useTradeoff:"Null safety makes missingness visible, but it does not validate arbitrary JSON. Check type and shape before building a typed model. A fallback is useful for display, but should not turn missing permission or identity into a valid value.",
        walkthrough:["Input: profile['nickname'] is the String ' kai '.","The type test narrows rawNickname to String; trim creates 'kai'; uppercase creates 'KAI'.","Output: label is KAI. Null, empty, or whitespace-only text yields GUEST, while a numeric nickname throws the explicit FormatException."],
        misconception:"?? handles null only; it does not reject wrong types or normalize blank text. This example uses a type test, then trim and an explicit blank rule before display formatting.",
        boundary:"Validate decoded maps for missing keys and unexpected value types. Treat empty and whitespace text according to a clear rule, and do not silently choose a security-sensitive default.",
        connection:"The factory lesson offers a place to convert raw values into valid domain objects. This lesson handles optional fields; the Future/Stream lesson then loads them asynchronously with errors and cancellation.",
        requirements:["Parse an optional nickname from a JSON-like Map<String, Object?> without an unchecked cast.","Use a display fallback for null/blank strings and report an unexpected type."],
        hints:["Use a type test such as `value is String` before assigning a String?.", "Keep null, blank, and wrong-type cases separate in the parser."],
        checks:["Valid text is normalized, null/blank input follows the display rule, and a wrong JSON type produces a controlled parse error.","No `!` assertion is needed and unexpected input does not crash through an unchecked cast."]
      },
      {
        mentalModel:"A Future represents one eventual result or error; a Stream represents a sequence of events that may continue over time. await pauses this async function's progress without blocking the event loop thread.",
        behavior:"await loadCount suspends until one result arrives or an error is thrown. await for subscribes to progress, waits for each event, and exits when the stream closes; breaking or leaving the loop cancels that subscription. CPU-heavy synchronous work still blocks the isolate.",
        useTradeoff:"Use Future for one response and Stream for repeated updates. A stream subscription has a lifecycle and must be canceled when using listen directly. Avoid creating unbounded events or leaving listeners attached to objects no longer needed.",
        walkthrough:["Input: loadCount returns a Future<int>, while progress emits 1, 2, then completes.","The function awaits the count, then await-for receives each progress event in sequence and prints it.","Output: one count result and three event lines. If the Future throws, control jumps to the surrounding error handler; if the stream never closes, the loop continues until canceled."],
        misconception:"await does not make CPU work parallel. A Future is not itself a new thread, and a Stream does not guarantee events arrive at a desired rate or never fail.",
        boundary:"Handle Future errors, stream errors, completion, cancellation, and backpressure/fast producers. Use try/finally for resources and cancel explicit StreamSubscription objects. Do not leak user data in emitted events.",
        connection:"Factory validation and nullable parsing from the prior lessons define the values this async boundary returns. Later architecture and capstone tasks add repositories, test fakes, cancellation, and progress UI.",
        requirements:["Await a one-shot count Future and consume a progress Stream.","Demonstrate cancellation when the consumer finishes early and handle a failure from either source."],
        hints:["Use await for for structured consumption, or store a StreamSubscription and call cancel in finally.","Use a Completer or a small test Stream to create deterministic events."],
        checks:["The count result is used once and progress events arrive in order.","On early exit the subscription is canceled, and Future/Stream errors are reported without an uncaught exception."]
      }
    ],
    scala: [
      {
        mentalModel:"A Scala 3 enum defines a closed set of named cases; cases with parameters carry data specific to that alternative. It resembles a small algebraic data type, not a string convention.",
        behavior:"Result.Found carries a String, Missing carries none, and Failed carries a reason. Pattern matching reveals the active case and the compiler can warn when cases are omitted. The syntax shown is Scala 3; Scala 2 uses sealed traits and case classes for a similar model.",
        useTradeoff:"Use enums when alternatives are finite and known in the module. Use an open interface when other modules must add implementations. Avoid a wildcard in a closed match if you want compiler help when a new case is introduced.",
        walkthrough:["Input: Result.Found('item-7').","A match checks the active case, binds the payload as value, and selects the Found branch.","Output: the consumer can display the found string. Result.Missing and Result.Failed are distinct and can receive separate handling."],
        misconception:"The enum defines the alternatives but does not ensure payload data meets business rules. A Missing case has no payload; an empty string in Found is still a found value.",
        boundary:"Add an explicit successful-empty case if empty results need different behavior. Keep failure messages safe for users and test every case. Do not use a catch-all just to silence a non-exhaustive match warning.",
        connection:"Immutable collections from lesson 1 provide values to these cases; Either in lesson 2 adds typed failure channels, and case classes in lesson 3 shape payload records for the progressive catalog project.",
        requirements:["Define Found, Missing, and Failed with an exhaustive consumer.","Distinguish an empty successful result from missing data."],
        hints:["Use enum Result: with cases carrying payloads in Scala 3.","Construct and match cases with Result.Found(...) and Result.Failed(...)."],
        checks:["All declared alternatives have intentional handling and the compiler warns if one is removed from the match.","Empty payload data does not get confused with absence, and raw failure details are not exposed indiscriminately."]
      },
      {
        mentalModel:"Either holds one of two typed values. By convention Left carries an error and Right carries success; unlike Option, the error side can explain why success was unavailable.",
        behavior:"With Scala 3's right-biased Either, map and flatMap operate on Right and leave Left unchanged. A chain can stop at the first Left and retain its error type while success values continue through the next operation.",
        useTradeoff:"Use Either when callers need structured failure reasons. Option is lighter for ordinary absence where no explanation matters. Avoid collapsing validation, missing data, and storage outages into one generic string or None.",
        walkthrough:["Input: lookup(''), lookup('unknown'), lookup('db-down'), and lookup('x').","The first three results use Left with InvalidId, NotFound, and Storage(\"unavailable\"); the final call uses Right with Item(\"x\").","Output: each expected failure remains distinct, while success carries the typed Item record."],
        misconception:"Left and Right are wrappers, not exceptions; the caller must inspect, fold, or transform the result. Scala 3 right-bias means transformations target Right, while Scala 2.12+ also has right-biased Either but older versions differ.",
        boundary:"Use a sealed error type for stable categories and avoid leaking storage exception details. Test each failure kind and success. If asynchronous calls are involved, distinguish Either from Future[Either[...]] and control both error layers.",
        connection:"The prior enum lesson defines domain failure alternatives. This lesson composes them into a success/error result; the next case-class lesson models the returned record, and later project work adds storage boundaries and tests.",
        requirements:["Implement validation and lookup as Either values with separate invalid-id, not-found, and storage errors.","Chain validation and lookup without discarding a failure reason."],
        hints:["Use a small enum or sealed trait for LookupError.","Use flatMap to call the next step only when the current result is Right."],
        checks:["Empty ID, missing data, and simulated storage failure produce their distinct Left cases.","The valid ID returns Right(Item(\"x\")), and expected failures do not use exceptions."]
      },
      {
        mentalModel:"A case class is a compact immutable data record with structural equality. The compiler provides construction, field access, pattern extraction, copy, and equality helpers.",
        behavior:"User(id, name) creates a value. The pattern User(id, name) extracts its fields; equality compares fields rather than object identity. copy can make a modified value while leaving the original unchanged.",
        useTradeoff:"Case classes make domain data concise and work well with pattern matching. They do not validate untrusted data and can expose every field in generated product operations. Use smart constructors or validated types when construction must enforce invariants.",
        walkthrough:["Input: user is User(7L, 'Mina').","Pattern matching binds id=7 and name=Mina. user.copy(name='Mina K') creates a second value.","Output: the original stays User(7, Mina), the copy has Mina K, and two records with equal fields compare equal."],
        misconception:"Immutability of the case class fields does not make referenced mutable objects immutable. A case class also does not prove that id is positive or that name is nonblank.",
        boundary:"Validate ranges and text before constructing trusted records. Avoid storing secrets in data classes that may appear in logs or generated toString output. Deeply nested case classes can make API changes affect many call sites.",
        connection:"The Either lesson carries success records and typed failures; this lesson defines the record shape. Later repository adapters and the capstone use case classes as validated domain values.",
        requirements:["Model an immutable order line with product id, unit price, and quantity.","Reject invalid input before construction and calculate total without mutating the record."],
        hints:["Use Long for identifiers and an appropriate decimal representation for money rather than binary floating point.","Use copy only for an intentional value change after validation."],
        checks:["A valid order line calculates the expected total and the source record remains unchanged.","Zero/negative quantity and invalid price are rejected before a trusted case class is created."]
      }
    ],
    r: [
      {
        mentalModel:"An R function is a closure: it packages expressions and remembers the environment in which it was created. Its returned value is usually the last expression evaluated.",
        behavior:"mean(x) computes a scalar mean, and `x - mean(x)` subtracts that scalar from every vector element using recycling. R evaluates arguments lazily as promises when used; the final vector expression is returned without an explicit return statement.",
        useTradeoff:"Functions reduce repeated analysis and make assumptions testable. Add explicit validation where the domain requires it. Printing or messaging at the end can accidentally return a different value; separate reporting from the pure transformation when possible.",
        walkthrough:["Input: x is c(2, 4, 6), whose mean is 4.","R subtracts 4 from each element, producing -2, 0, 2, then returns that vector.","Output: standardize(x) is c(-2, 0, 2). If x contains NA, mean(x) is NA by default and all resulting elements are NA."],
        misconception:"The function name does not imply statistical z-scoring; this code centers values but does not divide by standard deviation. The final expression is returned, not printed.",
        boundary:"Zero-length input gives a NaN mean; missing values propagate unless na.rm is chosen. Validate numeric input and explain missing-data policy. For true standardization check zero variance before dividing.",
        connection:"Vector assignments and missing values from the beginner stage feed into this function. The following lessons introduce data frames and import validation; the R analysis project can reuse pure summaries on validated columns.",
        requirements:["Write a centering function that requires numeric input and has a documented NA policy.","Handle empty input and optionally implement z-scoring with a zero-variance check."],
        hints:["Use is.numeric, length, and anyNA to make preconditions explicit.","Return the transformed vector as the final expression and keep cat/print outside the helper."],
        checks:["c(2,4,6) centers to -2,0,2 and the input remains unchanged.","Empty, nonnumeric, NA, and zero-variance inputs follow the documented policy."]
      },
      {
        mentalModel:"A data frame is a list of equal-length columns with row alignment. A factor is a categorical vector that stores integer codes plus labels called levels.",
        behavior:"data.frame combines the name and age vectors into two aligned columns. people$age extracts the age vector. Character strings remain character by default in R 4.0 and later; older R versions defaulted stringsAsFactors differently, so version assumptions matter.",
        useTradeoff:"Data frames suit rectangular observations with typed columns. Factors explicitly represent categories and help modeling functions use a declared level set. Character values are better for free-form text; accidental factor conversion can turn codes into confusing numeric levels.",
        walkthrough:["Input: Ana/Bo and ages 28/34 have equal lengths.","data.frame aligns first name with age 28 and second with age 34; `$age` selects the numeric column.","Output: 28 and 34 are returned. A factor for group labels stores categories and may retain a level even when no current row uses it."],
        misconception:"A factor's printed labels are not its internal integer codes. Character and factor columns behave differently in models and summaries; data.frame does not enforce key uniqueness.",
        boundary:"Check equal row counts, missing categories, and unused factor levels before group summaries. Explicitly set factor levels when order matters. For CSVs, specify classes to avoid losing leading zeros from identifiers.",
        connection:"Vector and NA lessons explain columns and missing values. The next lesson imports external data; the progressive analysis project uses data frames and factors to summarize validated categories.",
        requirements:["Create a people table with an explicit categorical group factor and summarize ages by group.","Retain category order and report groups with no observations deliberately."],
        hints:["Use factor(..., levels=...) when category order is part of the report.","Compare str, levels, and table(..., useNA='ifany') before summarizing."],
        checks:["Rows remain aligned and ages are numeric while group is a factor.","Unused levels and NA groups are either included or excluded according to an explicit rule."]
      },
      {
        mentalModel:"Import is a boundary where external text becomes typed R objects. Validation turns assumptions about columns, types, missing values, and ranges into checks instead of guesses.",
        behavior:"read.csv reads rows and columns, converts configured strings to NA, and infers unspecified types. Named colClasses explicitly import id and date as character; as.Date parses the declared YYYY-MM-DD format into Date values. anyNA catches missing values and parse failures before analysis. Leaving an identifier to guessing can turn 0012 into number 12.",
        useTradeoff:"Automatic import is convenient for exploratory work. Reproducible analysis should declare expected columns and types, validate row counts/ranges, and report rejected rows. Explicit column classes add setup but preserve identifiers and dates reliably.",
        walkthrough:["Input: a CSV contains id 0012, date 2026-04-05, a measurement, and possibly a missing field.","read.csv maps configured missing markers to NA and imports id and date as character, preserving the ID's leading zero.","as.Date parses date using the declared YYYY-MM-DD format; any missing or malformed date stops before later analysis.","Output: id is character and date is Date. Inspect other inferred types and validate required columns and measurements before analysis."],
        misconception:"Successful read.csv only means the file could be parsed; it does not establish that columns have the intended meaning or acceptable values.",
        boundary:"Handle empty files, malformed rows, unexpected encodings, duplicate IDs, and out-of-range values. Be careful with untrusted paths and large files; do not automatically print private source records into logs.",
        connection:"Data frames and factors from lesson 2 organize the imported table; functions from lesson 1 can validate columns. Later testing and capstone reporting preserve provenance and document exclusions.",
        requirements:["Import a CSV with explicit ID and date column types, then validate required columns and plausible measurement ranges.","Report malformed or rejected rows without silently dropping them."],
        hints:["Use colClasses for identifiers and dates when the format is known.","Check names(raw), nrow(raw), duplicated IDs, and range conditions before analysis."],
        checks:["Leading zeros in IDs survive import and date is parsed to Date using the explicit format.","Missing or malformed dates stop before analysis; missing columns, duplicate IDs, malformed rows, and implausible values produce clear diagnostics."]
      }
    ],
    matlab: [
      {
        mentalModel:"Logical indexing builds a mask that lines up with array positions; true positions are selected and false positions are skipped.",
        behavior:"x > 4 compares each element and returns a logical vector [false true true false]. x(mask) selects matching entries in the array's linear indexing order, producing [5 8]. The source x is unchanged.",
        useTradeoff:"Masks make numerical filters concise and avoid manual index loops. For a matrix, logical shape and linear-index behavior matter; use row/column subscripts when the intended axis should remain explicit.",
        walkthrough:["Input: x is [2 5 8 3].","x > 4 tests each value and yields [0 1 1 0] logically.","Output: x(mask) is [5 8]. If no element exceeds 9, the result is an empty array with a compatible type/shape."],
        misconception:"A logical mask does not mean an array of numeric weights. True/false values select positions; indexing a matrix with a linear mask can flatten selected values in column-major order.",
        boundary:"Mask dimensions must align with the indexed data. NaN comparisons are false, and implicit expansion can produce a larger matrix than intended when row/column shapes differ. Check orientation and empty/all-true masks.",
        connection:"The beginner indexing lesson established one-based positions; this lesson derives positions from a condition. The table and plotting lessons then apply the same filtering to named measurements and visual summaries.",
        requirements:["Select readings above a threshold and retain their original positions for reporting.","Handle no-match, all-match, row-vector, and column-vector inputs."],
        hints:["Store mask = x > threshold and use find(mask) when positions are needed.","Use size(mask) and size(x) before applying a matrix mask."],
        checks:["For [2 5 8 3] and threshold 4, the selected values are [5 8] at positions 2 and 3.","No-match returns empty output and a shape mismatch is detected instead of silently selecting the wrong axis."]
      },
      {
        mentalModel:"A table aligns heterogeneous variables by row. Each variable has a name and type, while each row represents one observation.",
        behavior:"table constructs two rows and names the columns Day and Temp. T.Temp uses dot access to return the Temp variable's numeric array. Table height counts observations; width counts variables, and table rows need aligned heights.",
        useTradeoff:"Tables keep names and mixed data types together, unlike a numeric matrix that forces one type. Use arrays for homogeneous numerical computation; use tables for records and summaries by named categories.",
        walkthrough:["Input: days [10;12] and temperatures [3.2;4.1] each have two rows.","table aligns row 1 values and row 2 values under explicit variable names.","Output: T.Temp returns 3.2 and 4.1. A missing or misspelled variable name causes an access error rather than selecting a different axis."],
        misconception:"Table rows and variables are different axes: height is rows; width is columns. Duplicate keys are not prevented just because data is in a table.",
        boundary:"Check matching column heights, missing entries, data type, and identifier uniqueness. Use curly brace or row/variable indexing deliberately because dot access returns a variable, not a complete table subset.",
        connection:"Logical indexing from lesson 1 can filter rows; plot from lesson 3 visualizes selected table variables. Later import and capstone work keep units and category fields attached to observations.",
        requirements:["Create a table of daily measurements with a named category and summarize temperature by category.","Check for missing values and duplicate observation IDs before summarizing."],
        hints:["Use table variable names to make units visible, such as TempC.","Use groupsummary or findgroups/splitapply for grouped calculations."],
        checks:["The expected row and variable counts are correct and each variable has the intended type.","Missing observations and duplicate keys are reported according to a stated policy."]
      },
      {
        mentalModel:"A plot maps data variables onto visual channels: x position, y position, marker/line style, labels, and scale. The axes object holds the coordinate system and its annotations.",
        behavior:"plot pairs each day value with the corresponding temperature and draws a line with circle markers. xlabel and ylabel assign axis descriptions; grid adds visual reference lines. The current axes receives those settings.",
        useTradeoff:"A line plot suggests ordered, connected measurements; a scatter plot may be better for unrelated observations. Labels and units make the chart interpretable, while too many markers or colors can obscure patterns.",
        walkthrough:["Input: day = [1 2 4], temperature = [18 21 19].","plot pairs positions: (1,18), (2,21), (4,19), and draws connecting segments using the actual x distances.","Output: a chart with labeled day and temperature axes. Uneven spacing on x remains visible; replacing day with row indices would hide that fact."],
        misconception:"A chart is not self-explanatory because it has a line. Axis labels, units, scale, and missing-data behavior are part of the data interpretation.",
        boundary:"NaN values can break line segments and missing points should not be silently replaced with zero. Check uneven spacing, multiple series, axis limits, and color contrast; do not imply a continuous trend where samples are categorical.",
        connection:"Tables from lesson 2 supply named measurement variables and logical masks from lesson 1 select subsets. The professional analysis project documents units, missing data, and publication-ready visual decisions.",
        requirements:["Plot two measured series with units, legend, and meaningful x values.","Represent missing readings honestly and explain whether connecting observations is appropriate."],
        hints:["Use hold on for multiple series and a legend with useful names.","Add NaN only as a missing marker when the plotting behavior is intended."],
        checks:["Axes state the variable and unit, and series are distinguishable without relying only on color.","Uneven x positions and missing points are shown honestly and no unexplained axis truncation distorts comparison."]
      }
    ],
    lua: [
      {
        mentalModel:"A Lua module is commonly a table of public values returned by a file. require locates that file, runs it the first time, and caches the returned value for later requires.",
        behavior:"local M creates a private module table, the function declaration assigns M.double, and return M becomes the result of require. Calls to require use package.path search rules and generally reuse the cached table rather than rerunning initialization.",
        useTradeoff:"Returning an explicit table keeps module exports visible and is portable across modern Lua styles. Keep initialization small and avoid I/O during require so importing a helper does not unexpectedly change files or environment state.",
        walkthrough:["Input: another file calls local mathTools = require('mathTools').","Lua searches package.path, executes the module file, and receives the returned M table.","Output: mathTools.double(4) returns 8. A second require normally returns the cached module table without re-running the file."],
        misconception:"Lua has no dedicated module keyword in this pattern; the returned table is the interface. Changing working directory can affect relative require search paths if package.path was configured carelessly.",
        boundary:"Module names and search paths differ across Lua versions and hosts. Avoid loadfile/dofile on untrusted paths, and test import in a clean process so cached state cannot hide initialization defects.",
        connection:"Tables and local scope from the beginner stage make this interface. The next lesson customizes table lookup, and the coroutine lesson handles cooperative work; the project later separates CLI from reusable helpers.",
        requirements:["Move a calculation into a module that returns a public table and keep CLI output in a separate file.","Require the module from another directory after setting an intentional package.path."],
        hints:["Return the module table at the end of the file.","Use package.path or a project layout rather than depending on an incidental current directory."],
        checks:["The consumer can call the exported function and a private helper is not part of the returned interface.","Requiring twice does not repeat unexpected side effects; import works from the documented project root."]
      },
      {
        mentalModel:"A metatable is a rulebook attached to a table. __index runs only when ordinary lookup cannot find a key, so it can provide defaults without copying them into every instance.",
        behavior:"settings has no raw theme key. Lookup checks settings, then finds __index in its metatable and reads defaults.theme, yielding light. An explicit settings.theme=false is present and therefore wins; false is not the same as missing/nil.",
        useTradeoff:"Metatables can centralize defaults and object-like behavior. Ordinary tables are simpler and clearer for plain data. Metamethods can make debugging and serialization surprising, so reserve them for a deliberate abstraction.",
        walkthrough:["Input: defaults.theme is light and settings is an empty table with __index=defaults.","settings.theme misses in the raw table, so Lua consults __index and returns defaults.theme.","Output: print shows light. Setting settings.theme=false stores false and stops fallback because the key now exists."],
        misconception:"__index does not copy defaults into settings. The example is a fallback view, not yet a read-only proxy; assigning a new key on settings still writes to settings.",
        boundary:"pairs(settings) normally sees raw keys, not defaults; __pairs varies by Lua version. To enforce read-only writes with __newindex, use an empty proxy so writes do not bypass the metamethod for existing raw keys. Test nil versus false explicitly.",
        connection:"The module table from lesson 1 can expose a configuration helper. Lesson 3 uses coroutines for resumable work; the project should keep simple configuration tables unless the metatable abstraction provides real value.",
        requirements:["Build a defaults-backed configuration view where explicit false overrides a true default.","If you implement a read-only proxy, reject both new and existing-key writes and document iteration behavior."],
        hints:["Use rawget or key-presence checks to distinguish absent from false.","A proxy must keep backing values separate from the table receiving writes."],
        checks:["A missing theme falls back to light while explicit false stays false.","Writes to a read-only proxy fail clearly, and iteration semantics are documented for the target Lua version."]
      },
      {
        mentalModel:"A coroutine is a suspended computation that can yield a value and later resume from that point. It is cooperative: control changes only when code yields or returns.",
        behavior:"coroutine.create returns a thread-like coroutine object in suspended state. First resume runs until yield('waiting'); the resume call returns true and waiting. A second resume continues after yield and returns true and done, then the coroutine is dead.",
        useTradeoff:"Coroutines simplify cooperative producers and task sequencing without OS threads. They do not run CPU work in parallel or preempt code that never yields; use a host event loop or OS-level concurrency for other needs.",
        walkthrough:["Input: worker begins suspended before its function executes.","First coroutine.resume(worker) runs to yield and returns true, 'waiting'. Second resume continues and returns true, 'done'.","Output: worker status becomes dead; a third resume returns false with an error instead of restarting it."],
        misconception:"Yielding is explicit cooperation, not parallel execution. A blocking function or infinite loop that never yields can still freeze the host application.",
        boundary:"Always inspect the boolean first return from resume because failures are returned rather than necessarily thrown to the caller. Handle early return, cancellation, and dead-coroutine resume; coroutine semantics across C-host boundaries can differ.",
        connection:"The module lesson organizes the producer for reuse; metatables can customize state objects but should not obscure coroutine status. Later project checkpoints stream one item at a time and test early consumer exit.",
        requirements:["Implement a producer coroutine that yields three values and then returns a completion marker.","Check resume success, status, early exit, and a resume attempt after completion."],
        hints:["Capture all results from coroutine.resume, including its leading success boolean.","Use coroutine.status before deciding whether more work can be resumed."],
        checks:["Values arrive one at a time in order and the final resume returns the completion value.","Resume errors are handled without confusing them with yielded data; a non-yielding worker is identified as blocking risk."]
      }
    ],
    perl: [
      {
        mentalModel:"A reference is a scalar value that points to another Perl data structure. Dereferencing follows arrows from the scalar to a hash key or array element, allowing nested records without copying every container.",
        behavior:"$user is a scalar holding a hash reference. $user->{tags} retrieves the array reference stored under tags, and [0] selects its first element. Assigning the reference to another scalar creates an alias to the same underlying structure.",
        useTradeoff:"References make nested JSON-like records practical. Deeply nested anonymous structures can become hard to reason about; define access helpers or object classes when the shape becomes a public contract.",
        walkthrough:["Input: user references a hash whose tags key contains an array reference ['new','student'].","The expression follows hash key tags, then array index zero.","Output: the scalar 'new' is printed. If tags is absent, reading the chain yields undef/warnings rather than a useful tag."],
        misconception:"Assigning a reference does not make a deep copy. Two variables can mutate the same hash or array through aliases.",
        boundary:"Autovivification can create nested containers when assigning through a missing path, which may hide typos. Check absent fields and empty arrays; validate untrusted decoded data before dereferencing and never interpolate raw values into SQL or shell commands.",
        connection:"Scalars, arrays, and hashes from the beginner stage are the pieces being referenced. The regex lesson parses flat log lines, while strictness/modules organize the nested records into reusable project code.",
        requirements:["Represent several learner records as array references to hashes and read an optional tag safely.","Demonstrate that a copied reference aliases the same record, then make an intentional shallow or deep copy."],
        hints:["Use exists before treating an optional hash key as present.","Use Data::Dumper or a debugger to inspect structure without assuming a display format."],
        checks:["The first tag is read correctly and an absent field is handled without warnings or a crash.","The learner can show whether edits affect an alias and explains the chosen copy behavior."]
      },
      {
        mentalModel:"A regular expression is a small pattern language applied to text. =~ asks whether a string matches; capture parentheses save matched parts so code can turn one line into structured fields.",
        behavior:"The pattern requires uppercase letters at the start, a colon, optional whitespace, then captures the rest of the line. On success, $1 holds kind and $2 holds message. Captures are special global match variables and should be copied before another regex changes them.",
        useTradeoff:"Regex is efficient for a simple known log-line format. It is not a full parser for nested formats such as JSON. Anchors reduce accidental partial matches; explicit parsing libraries are safer for complex or evolving schemas.",
        walkthrough:["Input: ERROR: disk full.","The start anchor matches, group 1 captures ERROR, the colon matches, whitespace is consumed, and group 2 captures disk full.","Output: kind is ERROR and message is disk full. A line with lowercase 'error' fails because [A-Z]+ requires uppercase letters."],
        misconception:"A match returns success/failure and updates captures; it does not automatically validate all business rules. $1 and $2 are not lexical variables and can be overwritten by a later successful regex.",
        boundary:"Test empty messages, tabs, embedded newlines, and extra separators. `$` can match before a final newline; use carefully for whole-record validation. Bound input length when processing untrusted logs to control memory and runtime.",
        connection:"References from lesson 1 hold parsed records; this lesson extracts fields from each line. Strictness and modules follow, then project work validates structured records and tests malformed input.",
        requirements:["Parse a log record into kind and message, rejecting malformed lines and preserving messages with extra colons.","Copy captures into lexical variables before performing another match."],
        hints:["Use anchors and a non-greedy or explicit field rule if delimiters can appear in the message.","Keep the regex simple and use a real parser if the format becomes nested."],
        checks:["A normal ERROR line yields the expected fields; lowercase and missing-colon lines are rejected.","Tabs, empty messages, trailing newline, and extra separators follow a documented rule."]
      },
      {
        mentalModel:"strict and warnings are compiler/runtime guardrails that turn many accidental mistakes into visible diagnostics. use imports a module at compile time and can import named functions into the current package.",
        behavior:"use strict enables rules such as declaring variables; use warnings reports suspicious operations. `use JSON::PP qw(decode_json)` loads the core JSON::PP module and imports decode_json. Parsing untrusted JSON can fail, so the call needs an explicit error path.",
        useTradeoff:"Warnings surface bugs early and should normally stay enabled. Modules provide reusable APIs and dependency boundaries; core JSON::PP avoids an extra install, while application-level modules can still have supply-chain and version concerns.",
        walkthrough:["Input: a valid JSON string is passed to decode_json.","The module parses the text and returns nested Perl references; a malformed string raises an error that the caller should catch or report.","Output: a Perl data structure for valid input; malformed input produces a controlled diagnostic instead of partially trusted data."],
        misconception:"Warnings are not failures to ignore and use does not validate the meaning of decoded data. Valid JSON may still have the wrong keys, types, or sizes for the application.",
        boundary:"Catch decoding failures narrowly, validate required fields, and cap resource use for untrusted input. Never turn warnings off globally to silence a single issue; avoid logging sensitive parsed payloads.",
        connection:"References from lesson 1 model decoded structures, and regex from lesson 2 is inappropriate for nested JSON. This lesson packages parser helpers; the capstone later validates, tests, and documents a module API.",
        requirements:["Create a module that decodes JSON, validates required fields, and returns a clear success/error result.","Keep strict and warnings enabled and test malformed JSON and wrong-shaped valid JSON."],
        hints:["Separate decode errors from schema validation errors.","Use a module test file and a clean Perl process to verify imports."],
        checks:["Valid JSON with the required schema is accepted.","Malformed JSON and missing/wrong-type fields fail deliberately without exposing the full private payload."]
      }
    ],
    haskell: [
      {
        mentalModel:"A data declaration defines a new type and its constructors define the possible shapes of values of that type. A constructor can carry data or represent a case with no payload.",
        behavior:"Result is one of Found String, Missing, or Failed String. Found and Failed are constructors that carry a String; Missing is a constant constructor. Values are immutable and evaluated lazily when their contents are demanded.",
        useTradeoff:"A custom result type preserves domain-specific failure distinctions better than Maybe, which only says present or absent. Use Either when a general error/success channel fits; a custom type is clearer when the domain has meaningful cases.",
        walkthrough:["Input: Found 'Mina' constructs a Result value with the Found tag and payload Mina.","A consumer can pattern-match the constructor to distinguish a found name from missing data or a failure reason.","Output: the states remain distinguishable. Found an empty string is still a successful value unless validation rejects it."],
        misconception:"The constructor name does not validate its payload; `Failed ''` is still a representable failure. This is a type-level set of cases, not a database or runtime validation mechanism.",
        boundary:"Raw failure messages can contain secrets; use stable error categories and safe display text. Decide whether empty success is valid. Pattern matching should cover every constructor, and large lazy payloads can retain memory if kept unevaluated.",
        connection:"Function signatures from the beginner stage type the values and recursion processes lists of them. This custom result model feeds the next exhaustive-match lesson and list transformations for the ingestion project.",
        requirements:["Model lookup as Found record, Missing, or Failed with a structured reason.","Decide whether an empty successful name is valid and encode/check that invariant."],
        hints:["Use a separate error type instead of one free-form string if callers branch on failure kind.","Create at least one value of every constructor and inspect it in GHCi."],
        checks:["All three outcomes are constructible and distinguishable.","Invalid empty values follow the stated rule and failure details safe for display are separated from diagnostics."]
      },
      {
        mentalModel:"A case expression asks which constructor shaped a value, binds any payloads, and evaluates the expression in the matching branch. It is a value-producing decision.",
        behavior:"describe inspects Result. Found binds name, Missing has no payload, and Failed binds reason. Each branch returns a String; concatenation happens only when the Found branch is selected. GHC can warn when a case omits a constructor under its warning settings.",
        useTradeoff:"Explicit matches make behavior auditable and let compiler warnings reveal new cases. A wildcard is convenient for truly uniform fallback behavior but can hide a new domain state that needs special treatment.",
        walkthrough:["Input: Failed 'disk unavailable'.","The match checks constructors, selects Failed, binds reason, and returns that reason string.","Output: describe returns 'disk unavailable'. Found 'Mina' returns 'Found: Mina'; Missing returns 'Not found'."],
        misconception:"case does not execute every branch and does not fall through. A branch is an expression and all branches should produce compatible result types.",
        boundary:"Enable useful pattern warnings such as -Wall and test each constructor. Distinguish a safe user message from a diagnostic failure reason; string concatenation is not automatically escaped for HTML or SQL output.",
        connection:"The previous lesson defines these constructors. The next lesson maps and filters collections of results; later tests and project adapters ensure every state is handled when the model evolves.",
        requirements:["Write a complete describe function for every Result constructor.","Add a new constructor and update the consumer rather than hiding it with a wildcard."],
        hints:["Keep one branch per constructor and bind payloads only in the constructors that carry them.","Compile with warnings enabled to see incomplete-pattern diagnostics."],
        checks:["Found, Missing, and Failed return the intended messages.","Adding a case produces a compiler warning/error until the consumer handles it; untrusted text is encoded at output boundaries."]
      },
      {
        mentalModel:"map transforms every list element; filter keeps only elements satisfying a predicate. Because Haskell lists are lazy, these transformations can describe work that happens incrementally as output is demanded.",
        behavior:"(>= 60) is an operator section equivalent to a function that checks whether its input is at least 60. filter keeps passing scores, then map doubles each retained score. The let bindings name these expressions without mutating scores.",
        useTradeoff:"Composed functions are concise and can stream over finite or infinite lists when consumers demand results incrementally. Repeated traversals or demanding a full result may use time/memory; for large strict datasets choose a suitable library and control evaluation deliberately.",
        walkthrough:["Input: scores = [50, 60, 80].","filter (>= 60) keeps [60, 80]; map (* 2) transforms those to [120, 160].","Output: doubled is [120, 160]; scores is unchanged. If no score passes, doubled is []."],
        misconception:"An operator section is partial application, not a special comparison rule. Laziness can defer work but does not make it free; a consumer must demand the result.",
        boundary:"An infinite list with no value satisfying the predicate can make filter search forever. A lazy accumulation can build thunks, so profile large folds and use strict variants when needed. Test empty lists.",
        connection:"The prior two lessons define explicit result constructors and exhaustive behavior. This lesson processes collections of values; later project work separates pure transformations from IO and tests empty/large inputs.",
        requirements:["Filter passing scores and compute a transformed report value with named intermediate steps.","Test empty input and describe what happens for an infinite list with no passing value."],
        hints:["Read (>= 60) as a function taking a score and comparing it to 60.","Use take to inspect a finite prefix when exploring a lazy result."],
        checks:["[50,60,80] produces [120,160] and the original list remains unchanged.","Empty input produces [], and the learner recognizes when lazy filtering may not terminate."]
      }
    ],
    elixir: [
      {
        mentalModel:"Function clauses are ordered pattern-and-guard alternatives. Elixir tries each clause until the pattern matches and the guard is true, then evaluates that clause body.",
        behavior:"The first clause checks integer membership in 60..100 and returns :pass; the second accepts integers 0..59 and returns :review. All other terms fall through to :invalid without relying on cross-type ordering.",
        useTradeoff:"Multiple clauses make domain cases concise. Guards are restricted expressions that can safely decide clause selection; use explicit validation for invalid types and ranges. Put narrow clauses before broad fallbacks to avoid shadowing useful cases.",
        walkthrough:["Input: classify(59), classify(60), classify(100), and classify(101).","59 fails the pass range and matches the review range; 60 and 100 match the pass range; 101 matches neither valid range.","Output: :review, :pass, :pass, and :invalid respectively. Text and negative values also return :invalid."],
        misconception:"A failed guard does not raise; it makes that clause ineligible and tries the next clause. The catch-all does not mean the input is valid, and a numeric comparison guard alone may not define a score range.",
        boundary:"Validate integer type and allowed range before categorizing. Test 59, 60, 100, 101, negative, and nonnumeric values. Never return sensitive raw validation data as a user-facing atom or log line.",
        connection:"The beginner case lesson matched tagged tuples; function clauses apply the same pattern ideas at function entry. Structs and Mix follow, and the progressive project tests domain boundaries before exposing a public API.",
        requirements:["Classify only integer scores from 0 through 100, separating pass, review, and invalid input.","Order clauses so invalid/out-of-range input cannot fall through as ordinary review."],
        hints:["Use is_integer/1 and range checks in guards, or return an explicit error tuple.","Place specific clauses before a deliberate fallback."],
        checks:["59 is review; 60 and 100 pass; negative, 101, and text produce an invalid result.","Every input path returns a documented value rather than relying on a comparison accident."]
      },
      {
        mentalModel:"A struct is a map marked with its defining module and a known set of fields. It gives map-shaped data a domain name and default field values, but does not automatically enforce business rules.",
        behavior:"defstruct generates a struct shape for User. `%User{...}` constructs that shape and uses true for omitted active. Struct field names are known when compiled; accessing an undeclared field is an error at compile time for the literal.",
        useTradeoff:"Structs make internal records clearer than anonymous maps and support pattern matching. Use plain maps for genuinely dynamic keys or external JSON; validate and convert those maps before trusting them as domain structs.",
        walkthrough:["Input: id=1 and name='Sol' are passed to the User struct literal.","Elixir fills the declared fields and uses the default active=true.","Output: a User struct with three fields. A missing id is still allowed by this declaration unless a constructor/validation function rejects it."],
        misconception:"defstruct is a shape declaration, not validation for nonblank IDs, valid names, or authorized state. A struct is map-like but comparisons and pattern matches also include its __struct__ identity.",
        boundary:"External maps can have missing, extra, or wrong-typed values. Avoid atomizing arbitrary external keys because atoms are not garbage-collected; whitelist known fields and avoid exposing raw exception or personal data.",
        connection:"Function guards from lesson 1 validate inputs before struct creation. The next lesson uses Mix to build and test modules; the catalog project should convert external records through a validated boundary.",
        requirements:["Define a User struct and a constructor function that validates required id/name fields.","Convert only whitelisted external map keys and reject missing IDs or wrong types."],
        hints:["Keep struct defaults as defaults, not as proof that supplied data is valid.","Pattern-match map values and return {:ok, user} or {:error, reason}."],
        checks:["A valid map becomes a User with the intended defaults.","Missing ID, blank name, wrong types, and unexpected keys are handled without creating unbounded atoms."]
      },
      {
        mentalModel:"Mix is Elixir's project tool: it reads mix.exs, resolves dependencies, compiles source, and runs tasks such as tests. Generated files are a starting structure, not magic source to edit blindly.",
        behavior:"mix new creates a project tree and metadata. `cd catalog` changes the shell into the project. `mix test` compiles files under lib and test, then runs matching *_test.exs files in the test environment.",
        useTradeoff:"Mix gives repeatable project conventions and dependency management. Keep source in lib and tests in test; generated build artifacts belong in _build and can be recreated. Dependencies add supply-chain and compatibility risk, so review and lock them.",
        walkthrough:["Input: run mix new catalog from a location where the toolchain is installed.","Mix writes project files and a mix.exs manifest. After entering the directory, mix test compiles and runs discovered tests.","Output: a clean default project reports no failing tests. Running from the wrong directory or with mismatched OTP/Elixir versions can fail before tests start."],
        misconception:"A successful command in a developer shell is not proof that a clean checkout, CI environment, or production release will work. Generated _build content is disposable output.",
        boundary:"Pin compatible Elixir/OTP and dependencies, avoid committing secrets, and test with a clean build. Do not run arbitrary dependency build scripts from untrusted sources without review.",
        connection:"Typed function clauses and validated structs from the previous lessons form the code and data that Mix packages. The progressive project adds focused ExUnit tests, dependency control, and release documentation.",
        requirements:["Move a helper into a Mix project module and write tests for success and invalid input.","Run the project tests after removing generated build output or from a fresh checkout."],
        hints:["Put application modules under lib and test modules under test with the _test.exs suffix.","Use mix deps.get only when dependencies are declared; keep mix.lock for reproducibility."],
        checks:["mix test discovers and runs the expected tests from the project root.","A clean build works with documented toolchain versions and no secrets or generated artifacts are required."]
      }
    ],
    fsharp: [
      {
        mentalModel:"A record describes a product: all named fields exist together. A discriminated union describes a choice among cases: exactly one case is active, with payloads belonging to that case.",
        behavior:"User groups Id and Name. Status is Pending, Ready carrying User, or Failed carrying a string. Pattern matching reveals the case and payload; compiler warnings help catch unhandled cases.",
        useTradeoff:"Records represent stable data; unions represent state. This is safer than multiple booleans that permit contradictory states. Use a result union with typed error cases when callers must distinguish failure causes.",
        walkthrough:["Input: Ready {Id=1; Name='Ari'} constructs the Ready case carrying a User.","A match on Status selects Ready and binds its User payload.","Output: the consumer can show Ari. Pending has no user payload, while Failed carries a reason; successful empty data should be modeled intentionally."],
        misconception:"A union's cases do not validate fields by themselves, and a record can still contain values outside business rules. The wildcard case can suppress warnings but conceal future variants.",
        boundary:"Avoid raw exception strings in the domain model; use structured error cases. Keep identifiers and display data validated, and represent successful empty separately if it differs from Pending or failure.",
        connection:"The beginner lessons bind values and write match expressions. This lesson adds domain types; pipelines and Option follow, and the .NET service capstone uses these types across repository boundaries.",
        requirements:["Model a job as Pending, Running, Completed result, or Failed with a typed reason.","Write an exhaustive renderer that distinguishes successful empty output from failure."],
        hints:["Use a record for fields that always coexist and a union for mutually exclusive states.","Prefer named error cases over free-form strings for behavior callers must branch on."],
        checks:["Each state is representable without contradictory flags.","Adding a new case requires updating consumers, and invalid data is rejected at the boundary."]
      },
      {
        mentalModel:"The pipe-forward operator takes a value on its left and passes it as the final argument to the function on its right. A pipeline reads as successive transformations of a value.",
        behavior:"scores flows into List.filter, which traverses the list and returns passing values; that new list flows to List.map, which doubles each one. These List operations are eager and allocate result lists while leaving the original immutable list untouched.",
        useTradeoff:"Pipelines make transformation order visible and avoid intermediate mutable variables. Long pipelines can hide repeated traversal or business meaning; introduce named steps, use Seq for lazy processing, or fold once when a measured workload needs it.",
        walkthrough:["Input: scores = [50; 60; 80].","List.filter eagerly produces [60; 80], and List.map eagerly produces [120; 160]. Seq.filter and Seq.map build a lazy sequence that runs when Seq.toList consumes it.","Output: both doubled and observed equal [120; 160], while scores is still [50; 60; 80]. Empty input produces empty outputs."],
        misconception:"|> changes argument order by supplying the left value to the next function; it is not a shell pipe. A pipeline also does not mutate the input list.",
        boundary:"Filtering after mapping may do unnecessary work if the predicate can be applied before transformation. Large eager lists use memory; Seq delays computation but may repeat work when enumerated more than once.",
        connection:"The record/union lesson supplies domain data for a pipeline. Option in the next lesson handles missing lookups; later tests and adapters build a typed service over these transformations.",
        requirements:["Validate scores, filter passing values, and map them into a report without changing input.","Name intermediate stages and compare eager List behavior with a Seq for a larger source."],
        hints:["Use List.filter before List.map when the condition depends on original score.","Write the pipeline one operator at a time and inspect the type of each intermediate value."],
        checks:["[50;60;80] produces passing=[60;80], doubled=[120;160], and observed=[120;160].","An empty list stays empty, and no hidden mutable update changes the source."]
      },
      {
        mentalModel:"Option makes a lookup's missing result explicit: Some contains a value; None contains nothing. The caller must decide what absence means instead of receiving a null and failing later.",
        behavior:"List.tryFind examines users in order and returns Some firstMatch or None. found is an option value. With duplicate matching IDs, the first match wins; an empty list returns None.",
        useTradeoff:"Option suits ordinary absence without an error explanation. Use Result when lookup can also fail for distinct operational reasons. Converting None to a fallback is useful only when the fallback is honest and visible to the user.",
        walkthrough:["Input: users contains records with IDs 2 and 4; id is 4.","tryFind checks each record until u.Id = id succeeds, then returns Some user4.","Output: found is Some user4. With no match it is None; with duplicate IDs the first matching record is returned."],
        misconception:"Option is not the same as an empty record or null. A caller that ignores None may still write a partial match or throw later.",
        boundary:"Decide whether duplicate IDs are valid, and test empty lists. If storage failures matter, do not collapse them into None; validate identifiers before lookup and avoid exposing private records in logs.",
        connection:"Pipelines from lesson 2 can search collections; this lesson makes absence explicit. The professional service uses Result for errors and Option for ordinary not-found outcomes across its repository adapter.",
        requirements:["Look up an ID and return an option; handle Some and None explicitly.","Add a duplicate-ID rule and distinguish not-found from storage failure in a richer result type."],
        hints:["Use List.tryFind and pattern match on Some user / None.","Keep external I/O error handling outside this pure list lookup."],
        checks:["A present ID returns the expected user, while empty or absent input returns None.","Duplicates are handled according to the chosen policy and no partial match crashes at runtime."]
      }
    ],
    objectivec: [
      {
        mentalModel:"ARC manages object lifetimes through strong ownership references. A strong reference keeps an object alive; a weak reference observes it without owning it and becomes nil when the object deallocates.",
        behavior:"The weak delegate reference does not increase the target's strong reference count. When the controller's owning references disappear, ARC can deallocate it and zero the weak delegate. ARC inserts retain/release operations, but it cannot collect a cycle of strong references.",
        useTradeoff:"A weak delegate is appropriate when the delegate should not be owned by the object sending callbacks. Use strong for ownership and copy for independent immutable values. Weak references add runtime bookkeeping and are not a general substitute for a clear ownership graph.",
        walkthrough:["Input: a coordinator strongly owns controller; an object stores controller as a weak delegate.","While the coordinator retains controller, the weak delegate can message it. When the strong owner releases it and no other strong references remain, ARC deallocates it and sets the weak slot to nil.","Output: later optional messaging sees nil rather than a dangling pointer. Two objects strongly retaining each other would remain alive in a retain cycle."],
        misconception:"ARC is reference counting, not tracing garbage collection. It does not infer which strong cycles are unintended; weak or unowned ownership must match the lifetime contract.",
        boundary:"Do not use unowned when a callback can outlive its target; dereferencing an invalid unowned reference can trap. Blocks can capture self strongly and create cycles. Test cancellation and deallocation, and keep private user data out of diagnostics.",
        connection:"Properties from the beginner stage established ownership attributes. The next lessons use Foundation collections and protocols; the capstone audits callback cycles, Swift interoperability, and resource cleanup.",
        requirements:["Draw the strong/weak ownership graph for a callback and break the owner-delegate cycle.","Test that the delegate becomes nil after its owner releases the target."],
        hints:["Use weak for a non-owning delegate reference and keep a separate strong owner alive intentionally.","Use a deinit marker or weak test reference to observe release in a Foundation/Xcode test."],
        checks:["The intended owner keeps the object alive, while the delegate alone does not.","After the owner releases it, the weak reference is nil and callbacks do not target a deallocated object."]
      },
      {
        mentalModel:"Lightweight generics annotate what element types a collection is expected to contain. They help the compiler and API readers, but they do not inspect untrusted bytes when data arrives at runtime.",
        behavior:"NSArray<NSString *> communicates a string element expectation. firstObject returns a nullable object; the _Nullable local and nil branch make the empty case explicit. The compiler uses the generic annotation, while the runtime collection can still originate from an untyped external source.",
        useTradeoff:"Typed collections improve API clarity and reduce casts in trusted code. At a serialization boundary, validate each element before using it. Swift-native arrays or typed models may be better when interoperating only with Swift code.",
        walkthrough:["Input: names contains 'Ari' and 'Bo'.","firstObject returns Ari and the nil check selects the nonempty branch.","Output: the program logs Ari. If names is empty, first is nil and the else branch logs No names; decoded untyped arrays still need element validation."],
        misconception:"Generics are compiler metadata and not a runtime schema validator. A typed variable also does not mean the collection is nonempty.",
        boundary:"Handle empty collections and validate JSON elements by class/type before casting. Avoid force casts on external values. Consider copying mutable collections at API boundaries if callers must not change stored data.",
        connection:"ARC from lesson 1 governs the object references stored in Foundation arrays. Protocol contracts in lesson 3 abstract storage behavior; the capstone validates external records before exposing typed models.",
        requirements:["Read the first string from a possibly empty array and validate each element of an external untyped array.","Reject or report non-string values instead of force-casting them."],
        hints:["Use firstObject's nullable result deliberately.","Use isKindOfClass: before converting untrusted Objective-C collection elements."],
        checks:["A nonempty string collection yields its first item and an empty one yields a handled absence.","An unexpected object type is rejected safely, and no unchecked cast is used at the boundary."]
      },
      {
        mentalModel:"A protocol is a named contract: an object promises it can answer specified messages. A consumer can depend on that capability rather than knowing a concrete class.",
        behavior:"Store declares a nullable string-returning method. A class adopting Store must implement the selector with a compatible signature. A consumer sends that message through an id<Store> reference; nil means absence is allowed by the return contract.",
        useTradeoff:"Protocols create replaceable boundaries for production and fake storage. Keep protocols small and stable; if callers need to distinguish missing, invalid, and unavailable, use a richer result type rather than overloading nil.",
        walkthrough:["Input: a consumer receives a Store implementation and calls stringForKey: with 'theme'.","The runtime dispatches the selector to the concrete class. It returns a string when found or nil for the documented absence case.","Output: the consumer can render the value or use an explicit missing-key path. Another class can satisfy Store without inheriting from the first implementation."],
        misconception:"A protocol declares behavior but does not implement storage, validation, or error recovery. Nullability annotations guide callers but do not validate serialized input at runtime.",
        boundary:"Name selectors to avoid accidental collisions with NSObject/Foundation APIs. Validate required keys, avoid logging sensitive values, and document thread-safety and ownership expectations for implementations.",
        connection:"ARC controls the lifetime of the object referenced by the protocol. Foundation collections carry validated values; later fake-dependency tests and the library capstone use this contract to isolate domain logic from storage.",
        requirements:["Define a Store protocol with a nonconflicting selector and implement both a real-looking store and a fake.","Have a consumer handle found and missing values explicitly."],
        hints:["Use a nullable return annotation when absence is part of the contract.","Test the consumer with a fake that returns a value, nil, and a failure if the API distinguishes one."],
        checks:["Two unrelated classes can satisfy the contract and the consumer needs no concrete class knowledge.","Callers handle nil intentionally, and the selector does not collide with an unrelated framework method."]
      }
    ]
  };

  const exampleReviewOverridesByLessonId = new Map([
    ["css-beginner-1", {status:"reviewed",verification:"walkthrough-reviewed",notes:["Language example reviewer approved the corrected rem/em explanation."]}],
    ["powershell-beginner-3", {status:"reviewed",verification:"walkthrough-reviewed",notes:["Language example reviewer approved the -File pipeline and aligned walkthrough."]}],
    ["scala-beginner-1", {status:"reviewed",verification:"walkthrough-reviewed",notes:["Language example reviewer approved the double-quoted String type-mismatch trace."]}],
    ["swift-intermediate-3", {status:"reviewed",verification:"walkthrough-reviewed",notes:["Language example reviewer approved the corrected Swift 5.6 syntax and ExistentialAny enforcement explanation; walkthrough-only, not runtime-executed."]}],
    ["haskell-beginner-1", {status:"reviewed",verification:"walkthrough-reviewed",notes:["Language example reviewer approved the standalone main module and trace."]}]
  ]);

  const register = window.POLYGLOT_REGISTER_LANGUAGE_TRACK = (track) => {
    const course = CODECADEMY_COURSES[track.id] || {
      id:track.id, name:track.name, icon:track.icon || "⌘", color:track.color || "#4f46e5",
      tagline:"Study language fundamentals, professional tools, and project practice.", units:[]
    };
    course.name = track.name;
    course.icon = track.icon || course.icon;
    course.color = track.color || course.color;
    course.tagline = "Language-specific lessons from beginner syntax through advanced engineering and a professional capstone; shared foundations are supplemental.";
    course.catalog = {
      category:track.kind, executionMode:"walkthrough", extension:track.ext,
      setupGuide:track.setup, officialDocs:[{label:"Official documentation", url:track.docs}],
      actualTopics:track.stages.flatMap((stage) => stage[2].map((item) => item.title))
    };
    course.units = track.stages.map((stage, stageIndex) => ({
      id:track.id + "-professional-stage-" + (stageIndex + 1),
      title:stage[0] + " · " + stage[1],
      lessons:stage[2].map((item, lessonIndex) => {
        const id = track.id + "-" + ["beginner","intermediate","advanced","professional"][stageIndex] + "-" + (lessonIndex + 1);
        const exampleReviewOverride = exampleReviewOverridesByLessonId.get(id);
        const pendingExampleReview = exampleReviewOverride?.status === "pending";
        const depth = stageIndex === 0
          ? depthNotes[track.id]?.[lessonIndex]
          : stageIndex === 1 ? intermediateDepthNotes[track.id]?.[lessonIndex] : null;
        const isCapstone = stageIndex === 3 && lessonIndex === 0;
        const goals = [
          "Understand " + item.term + " in " + track.name + ".",
          "Trace the example and explain its result.",
          "Apply the idea to a new input and state its boundary behavior."
        ];
        const annotations = "<li>" + esc(item.annotation) + "</li><li>Relate this syntax to the input and result described in the walkthrough.</li>";
        const steps = item.trace.split(/(?<=[.!?])\s+/).filter(Boolean).map((value) => "<li>" + esc(value) + "</li>").join("");
        const detailList = (label, values) => "<p><strong>" + esc(label) + "</strong></p><ul>" + values.map((value) => "<li>" + esc(value) + "</li>").join("") + "</ul>";
        const depthContent = depth
          ? "<section class=\"lesson-depth-review\"><h3>Build a deeper model</h3>" +
            "<p><strong>Mental model:</strong> " + esc(depth.mentalModel) + "</p>" +
            "<p><strong>What " + esc(track.name) + " does:</strong> " + esc(depth.behavior) + "</p>" +
            "<p><strong>Why use it and trade-offs:</strong> " + esc(depth.useTradeoff) + "</p>" +
            "<p><strong>Worked input-to-output trace:</strong></p><ol>" + depth.walkthrough.map((value) => "<li>" + esc(value) + "</li>").join("") + "</ol>" +
            "<p><strong>Misconception to avoid:</strong> " + esc(depth.misconception) + "</p>" +
            "<p><strong>Boundary, safety, or performance note:</strong> " + esc(depth.boundary) + "</p>" +
            detailList("Coding practice requirements", depth.requirements) +
            detailList("Hints", depth.hints) +
            detailList("Check your work", depth.checks) +
            "<p><strong>Where this connects next:</strong> " + esc(depth.connection) + "</p>" +
            "<p><strong>Execution availability:</strong> This example is a language-specific walkthrough. The Polyglot local runner is not configured to execute " + esc(track.name) + "; use the setup guidance and a suitable local toolchain for execution.</p></section>"
          : "";
        const stages = isCapstone
          ? "<div class=\"capstone-roadmap\"><strong>Capstone delivery phases</strong><ol><li>Define users, inputs, outputs, constraints, and an appropriate threat model.</li><li>Design data and module boundaries; build the smallest useful core.</li><li>Add automated checks for success, empty values, invalid input, and failure behavior using documented language tools.</li><li>Review accessibility or operational usability, privacy, security, performance, and maintainability where they apply.</li><li>Package, document, deploy or publish, rehearse rollback, and explain trade-offs with evidence.</li></ol></div>"
          : "";
        const official = "<p><strong>Official reference:</strong> <a href=\"" + esc(track.docs) + "\" target=\"_blank\" rel=\"noopener noreferrer\">" + esc(track.name) + " documentation</a>.</p>";
        return {
          id, title:item.title, badge:stage[1].toUpperCase(), learningTopics:goals.concat([item.term,"debugging","testing","professional practice"]),
          ...(depth ? {
            depthReview:{
              status:pendingExampleReview ? "needs-review" : "deep-reviewed",
              ...(!pendingExampleReview ? (stageIndex === 0 ? {batch:"beginner-foundations-2026-11",reviewedAt:"2026-11-05"} : {batch:"intermediate-foundations-2026-11",reviewedAt:"2026-11-05"}) : {}),
              scope:["mental-model","runtime-behavior","why-and-trade-offs","worked-trace","misconceptions","boundaries","practice-requirements-hints-checks","course-connections"]
            },
            exampleReview:exampleReviewOverride
              ? exampleReviewOverride
              : stageIndex === 1
              ? {status:"reviewed",verification:track.id === "powershell" && lessonIndex === 1 ? "runtime-executed" : "walkthrough-reviewed",...(track.id === "powershell" && lessonIndex === 1 ? {runtime:"Windows PowerShell 5.1.26100.9818"} : {})}
              : {status:"reviewed",verification:track.id === "powershell" ? "runtime-executed" : "walkthrough-reviewed",...(track.id === "elixir" && lessonIndex === 0 ? {notes:["Clarified variable rebinding and ^ pinning after reviewer feedback."]} : {})},
            practiceRequirements:depth.requirements, practiceHints:depth.hints, practiceChecks:depth.checks
          } : {}),
          glossaryTerms:[{term:item.term,aliases:item.aliases,def:item.definition,distinction:item.distinction}],
          filename:"example." + track.ext, command:"Walkthrough only · " + track.setup,
          runnerMode:"guided", walkthroughOnly:true, sourceCheckOnly:true, knowledgeTopic:true, capstone:isCapstone,
          practiceTask:item.practice,
          debuggingPractice:"Recreate this lesson's common mistake: " + item.pitfall + " Use the documented " + (track.kind === "Markup language" || track.kind === "Styling language" ? "browser and developer tools" : "toolchain") + " to find the first incorrect result, fix one cause, and verify it again.",
          edgeCase:item.edge,
          starterCode:item.example, tasks:[],
          assessment:[{prompt:"What does " + item.term + " mean in this example?",choices:[item.definition,"The local runner executes this language.","The feature has no edge cases.","A keyword alone proves correctness."],answer:0,explanation:item.definition + " Use the example and edge case to check your reasoning; this course does not execute this language."}],
          narrative:"<p><strong>" + esc(item.title) + ".</strong> " + esc(item.definition) + "</p>" +
            "<div class=\"theorem-box\"><div class=\"theorem-title\">Learning goals</div><ul>" + goals.map((goal) => "<li>" + esc(goal) + "</li>").join("") + "</ul></div>" +
            "<p><strong>Syntax in context</strong></p><p>" + esc(item.definition) + "</p>" +
            "<p><strong>Annotated example</strong></p><pre><code>" + esc(item.example) + "</code></pre><ul>" + annotations + "</ul>" +
            "<p><strong>How it runs</strong></p><ol>" + steps + "</ol>" +
            "<p><strong>Common mistake:</strong> " + esc(item.pitfall) + "</p>" +
            "<p><strong>Debugging practice:</strong> Recreate the mistake above in this " + esc(track.name) + " example. Use the documented " + esc(track.kind === "Markup language" || track.kind === "Styling language" ? "browser and developer tools" : "toolchain") + " to locate the first wrong value or report, fix one cause, and recheck this edge case: " + esc(item.edge) + " The project runner does not execute this track.</p>" +
            "<p><strong>Practice:</strong> " + esc(item.practice) + "</p>" +
            "<p><strong>Edge case to check:</strong> " + esc(item.edge) + "</p>" +
            "<p><strong>Check your understanding:</strong> What does " + esc(item.term) + " mean in this example?</p>" +
            "<p><strong>Answer:</strong> " + esc(item.definition) + "</p>" +
            depthContent +
            "<p><strong>Setup:</strong> " + esc(track.setup) + "</p>" + official + stages
        };
      })
    }));
    CODECADEMY_COURSES[track.id] = course;
    window.POLYGLOT_LANGUAGE_CATALOG = window.POLYGLOT_LANGUAGE_CATALOG || {};
    window.POLYGLOT_LANGUAGE_CATALOG[track.id] = {
      id:track.id, name:track.name, category:track.kind, executionMode:"walkthrough", docs:track.docs, setup:track.setup
    };
    return course;
  };
  data.forEach((track) => register(track));
})();
