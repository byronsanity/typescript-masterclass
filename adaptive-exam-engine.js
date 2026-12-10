/* Data-only deterministic adaptive exam engine. It never accesses DOM/storage,
 * executes source, or invokes the local code runner. */
(function (root) {
  "use strict";
  const RUNNER = ["javascript","typescript","sql","python","rust","go","java","php","cpp","csharp","ruby","c"];
  const EXTERNAL_GUIDANCE = {
    html:"Use a current browser and its developer tools; consult the browser's HTML reference documentation.",
    css:"Use browser developer tools to inspect the cascade and the CSS reference for the supported browser.",
    bash:"Use Bash itself (for example, bash -n file.sh, then bash file.sh) and the GNU Bash manual for the installed version.",
    powershell:"Use pwsh or the version named by the lesson; consult Microsoft Learn for that PowerShell release.",
    kotlin:"Use kotlinc or Kotlin/JVM tooling and the matching Kotlin language documentation.",
    swift:"Use swift or swiftc with a matching Swift toolchain and Swift language documentation.",
    dart:"Use the Dart SDK (dart analyze, then dart run) and documentation for that SDK version.",
    scala:"Use scala/scalac for the stated Scala version and its matching language documentation.",
    r:"Use Rscript or the R console and the manuals for the installed R release.",
    matlab:"Use MATLAB with the release named by the lesson and the corresponding MathWorks documentation.",
    lua:"Use the Lua interpreter for the stated version and its reference manual.",
    perl:"Use perl -c followed by the Perl interpreter; check documentation for the installed Perl version.",
    haskell:"Use GHC/runghc for the stated language baseline and matching GHC documentation.",
    elixir:"Use the Elixir CLI with a compatible Erlang/OTP release and version-matched documentation.",
    fsharp:"Use dotnet fsi or a .NET F# project and the documentation for its SDK target.",
    objectivec:"Use Clang with the matching Apple SDK and Foundation frameworks; verify platform-specific APIs.",
    laravel:"Use PHP 8.2+ and a Laravel 11 project created with Composer/Artisan; follow Laravel 11 documentation.",
    plc:"Use a vendor IEC 61131-3 engineering environment/runtime and verify its dialect. This simulator is not a compiler or certified safety controller."
  };
  const NAMES = {
    loops:"Loop boundaries and termination", prefix:"Prefix sums, negatives, and empty input",
    brackets:"Stacks, nesting, and recursion", logic:"Short-circuiting and precedence",
    alias:"Mutation, aliasing, and value semantics", complexity:"Time and space complexity",
    division:"Division and numeric types", sqlJoin:"SQL joins, NULLs, and fanout",
    sqlGroup:"SQL grouping and NULLs", sqlHaving:"SQL GROUP BY and HAVING",
    sqlWindow:"SQL window ranking and ties", plcSeal:"PLC NC stop and seal-in",
    plcDouble:"PLC multiple-coil overwrite", plcTimer:"PLC edge detection and TON behavior",
    plcAnalog:"PLC analog scaling and hysteresis", plcState:"PLC state machines and safe restart",
    css:"CSS cascade and specificity", shell:"Shell quoting and exit status",
    powershell:"PowerShell pipeline and error handling", laravel:"Laravel request validation and authorization",
    missing:"R NA and MATLAB NaN masks", html:"HTML text and safe rendering",
    harvested:"Course-linked recall", order:"Execution order and invariants", bridge:"Challenge transfer",
    incident:"Production incident decision", bug:"Bug isolation and counterexamples",
    hdl:"Clocked HDL state and reset semantics", lowlevel:"Memory, ranges, and calling conventions",
    functional:"Pattern matching, immutability, and message order",
    enterprise:"Runtime, query, security, and domain-specific behavior"
  };
  const FAMILIES = {
    hdl:["verilog","vhdl"],
    lowlevel:["zig","assembly","ada","nim"],
    functional:["clojure","erlang","ocaml","haskell","elixir","fsharp"],
    enterprise:["julia","fortran","cobol","vbnet","groovy","solidity","gdscript","graphql","nix","crystal"]
  };
  const sessions = new Map();
  let serial = 0;
  function registry() {
    try { if (typeof CODECADEMY_COURSES !== "undefined") return CODECADEMY_COURSES; } catch (_) {}
    return root.CODECADEMY_COURSES || {};
  }
  function isWalkthrough(id) {
    const course=registry()[id], catalog=course&&course.catalog;
    return Boolean((catalog&&catalog.executionMode==="walkthrough")||!RUNNER.includes(id));
  }
  function externalGuidance(id) {
    if(EXTERNAL_GUIDANCE[id])return EXTERNAL_GUIDANCE[id];
    const course=registry()[id],guide=course&&course.catalog&&course.catalog.setupGuide;
    return guide||null;
  }
  function familyFor(id) {
    const names=Object.keys(FAMILIES);
    for(let i=0;i<names.length;i++)if(FAMILIES[names[i]].includes(id))return names[i];
    return "core";
  }
  function practice() {
    try { if (typeof SOCRATIC_PRACTICE !== "undefined") return SOCRATIC_PRACTICE; } catch (_) {}
    return root.SOCRATIC_PRACTICE || [];
  }
  function glossary() { return Array.isArray(root.POLYGLOT_GLOSSARY) ? root.POLYGLOT_GLOSSARY : []; }
  function challengeCatalog() { return Array.isArray(root.POLYGLOT_CODING_CHALLENGES) ? root.POLYGLOT_CODING_CHALLENGES : []; }
  function retention() { return root.POLYGLOT_LESSON_RETENTION || {lessonsById:{}}; }
  function courseName(id) { const c=registry()[id]; return c && c.name || id; }
  function lessons(id) {
    const course=registry()[id], rows=[];
    (course && course.units || []).forEach(function(u){(u.lessons||[]).forEach(function(l){if(l&&l.id)rows.push(l);});});
    return rows;
  }
  function lessonLink(id, query) {
    const rows=lessons(id);
    return rows.find(function(l){return l.id===query;}) ||
      rows.find(function(l){return query && (l.title||"").toLowerCase().includes(String(query).toLowerCase());}) || rows[0] || null;
  }
  function trackChallenges(id) {
    const ids=new Set(lessons(id).map(function(l){return l.id;}));
    return challengeCatalog().filter(function(c){return c.courseId===id&&(c.relatedLessonIds||[]).some(function(x){return ids.has(x);});});
  }
  function hash(s) { let h=2166136261; for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0; }
  function random(seed) {
    let a=hash(seed)||0x6d2b79f5;
    return function(){a=(a+0x6d2b79f5)|0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};
  }
  function int(r,min,max){return min+Math.floor(r()*(max-min+1));}
  function pick(r,a){return a[Math.floor(r()*a.length)];}
  function show(x){if(x===undefined)return"";if(typeof x==="string")return x;try{return JSON.stringify(x);}catch(_){return String(x);}}
  function clean(x){return x===null||x===undefined?"":String(x).trim().replace(/\r\n/g,"\n");}
  function same(a,b) {
    if(typeof b==="number"){const n=typeof a==="number"?a:Number(clean(a));return Number.isFinite(n)&&n===b;}
    let x=a;if((Array.isArray(b)||(b&&typeof b==="object"))&&typeof a==="string"){try{x=JSON.parse(a);}catch(_){return false;}}
    if(Array.isArray(b)||(b&&typeof b==="object"))return deepEqual(x,b);
    return clean(a)===clean(b);
  }
  function deepEqual(a,b){
    if(a===b)return true;
    if(a===null||b===null||typeof a!=="object"||typeof b!=="object")return false;
    if(Array.isArray(a)!==Array.isArray(b))return false;
    const ak=Object.keys(a).sort(),bk=Object.keys(b).sort();
    return ak.length===bk.length&&ak.every(function(k,i){return k===bk[i]&&deepEqual(a[k],b[k]);});
  }
  function rating(v){return Math.max(600,Math.min(2000,Number(v)||1000));}
  function difficulty(v){
    const s=String(v||"").toLowerCase();
    if(s==="easy"||s==="beginner")return"Easy";if(s==="hard"||s==="advanced"||s==="mastery")return"Hard";
    if(s==="medium"||s==="intermediate")return"Medium";
    const n=Number(v)||1000;return n<850?"Easy":n>=1400?"Hard":"Medium";
  }
  function diffRank(d){return d==="Hard"?2:d==="Medium"?1:0;}
  function confidence(v){if(typeof v==="number")return Math.max(0,Math.min(1,v>1?v/100:v));const s=String(v||"").toLowerCase();return s==="high"||s==="certain"?0.9:s==="low"||s==="guess"?0.2:0.5;}
  function choiceRows(labels,answer,why){return labels.map(function(t,i){const id=String.fromCharCode(65+i);return{id:id,label:id,text:String(t),whyWrong:i===answer?null:why[i],whyCorrect:i===answer?why[i]:undefined};});}
  function mcq(a){
    const choices=choiceRows(a.options,a.answer,a.why||[]);
    const q={format:"mcq",prompt:a.prompt,code:a.code||"",input:a.input,choices:choices,correctAnswer:choices[a.answer].id,expectedDisplay:choices[a.answer].text,
      workedTrace:a.trace||[],mentalModel:a.model||"Trace the current state after each operation.",edgeCaseRule:a.edge||"Check empty input and the boundary values.",
      explanation:a.explanation||choices[a.answer].whyCorrect,relatedLessonId:a.lesson||null,relatedChallengeId:a.challenge||null,linkedSkillId:a.skill||a.topic};
    if(a.stackVariantKey)q.stackVariantKey=a.stackVariantKey;
    return q;
  }
  function conceptDistractors(id,excludeTerm){
    const out=[],seen=new Set(),add=function(value){
      const text=clean(value),key=text.toLowerCase();
      if(text&&key!==clean(excludeTerm).toLowerCase()&&!seen.has(key)){seen.add(key);out.push(text);}
    };
    glossary().filter(function(t){return((t.languages||[]).includes(id)||(t.lessonLinks||[]).some(function(l){return l.courseId===id;}))&&t.term!==excludeTerm;})
      .forEach(function(t){
        if(t.distinction)add(String(t.term)+" distinction: "+t.distinction);
        else if(t.def)add(String(t.term)+": "+t.def);
      });
    lessons(id).forEach(function(l){
      const detail=l.outcome||l.learningGoal||l.summary;
      if(l.title&&detail)add(String(l.title)+": "+String(detail));
    });
    const family=familyFor(id),byFamily={
      core:["A type annotation or static declaration validates untrusted runtime input automatically.","Assignment always makes a deep copy of nested mutable values.","A successful happy-path example proves boundary behavior is correct.","A skipped short-circuit operand still performs its side effects."],
      hdl:["A clocked process should use blocking assignments for every state register so updates become visible immediately.","A missing assignment in a clocked process always infers a transparent latch.","An asynchronous reset is sampled only on the active clock edge."],
      lowlevel:["A pointer or slice stays valid after its allocator has released the backing storage.","Signed and unsigned values have identical range and comparison behavior.","A callee may restore a caller-owned stack frame in any order without affecting return state."],
      functional:["A later pattern clause can override an earlier matching clause automatically.","Persistent collections are copied in full for every update.","An actor mailbox guarantees a global ordering across messages from every sender."],
      enterprise:["A database join automatically removes duplicate rows before aggregation.","An external call is safe before effects are recorded because checks-effects-interactions is optional.","A static type annotation prevents all runtime values outside its declared type."]
    };
    (byFamily[family]||byFamily.core).forEach(add);
    return out;
  }
  function shuffleMcq(q,id,r){
    if(!q||q.format!=="mcq"||!Array.isArray(q.choices))return q;
    const old=q.choices,correct=old.find(function(x){return x.id===q.correctAnswer;})||old[0];
    if(!correct)return q;
    const unique=[correct],seen=new Set([clean(correct.text).toLowerCase()]);
    old.forEach(function(row){
      if(!row||row===correct)return;const text=clean(row.text),key=text.toLowerCase();
      if(text&&!seen.has(key)&&unique.length<4){seen.add(key);unique.push(row);}
    });
    const fillers=conceptDistractors(id,correct.text);
    for(let i=0;unique.length<4&&fillers.length;i++){
      const text=fillers.shift(),key=clean(text).toLowerCase();
      if(seen.has(key))continue;seen.add(key);
      unique.push({text:text,whyWrong:"This is a real nearby concept, but it does not satisfy the condition asked in this question."});
    }
    const fallback=["The boundary is included only when the contract uses an inclusive comparison.",
      "The operation preserves prior state until its explicit update condition is met.",
      "Evaluation order determines which value is visible at the next step.",
      "A shallow copy duplicates the outer container but may retain nested references."];
    for(let i=0;unique.length<4&&i<fallback.length;i++)if(!seen.has(fallback[i].toLowerCase())){
      seen.add(fallback[i].toLowerCase());unique.push({text:fallback[i],whyWrong:"This nearby rule does not match the input and contract stated in this question."});
    }
    const correctText=clean(correct.text),rows=unique.slice();
    for(let i=rows.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const tmp=rows[i];rows[i]=rows[j];rows[j]=tmp;}
    q.choices=rows.map(function(row,i){const idChar=String.fromCharCode(65+i),text=clean(row.text),isCorrect=text===correctText;
      return{id:idChar,label:idChar,text:text,whyWrong:isCorrect?null:row.whyWrong||"This option does not match the traced behavior.",whyCorrect:isCorrect?row.whyCorrect||correct.whyCorrect||q.explanation:undefined};});
    const answerRow=q.choices.find(function(x){return clean(x.text)===correctText;});
    q.correctAnswer=answerRow?answerRow.id:q.choices[0].id;
    if(!answerRow)q.expectedDisplay=q.choices[0].text;
    q.expectedDisplay=correctText;
    return q;
  }
  function domainDistractors(id){
    const byTrack={
      sql:["Move a right-side status condition from LEFT JOIN ON into WHERE, then expect unmatched parents to remain.","Use COUNT(*) when an unmatched joined key should contribute zero.","Aggregate after a one-to-many join without checking whether the joined rows duplicate the parent measure."],
      plc:["Treat a FALSE normally-closed Stop input as healthy and preserve the seal-in state.","Assume an uncalled TON function block receives IN := FALSE and resets itself.","Overwrite the latched first-out cause when a later alarm arrives."],
      laravel:["Apply every request field with update($request->all()) before authorizing the operation.","Treat route model binding as authorization for the requested action.","Load each related model inside a response loop without checking query count."],
      bash:["Expand a path variable unquoted and assume spaces remain inside one argument.","Assume set -e catches every failure in every conditional and pipeline context.","Build a command string and evaluate it to preserve argument boundaries."],
      powershell:["Treat native process exit codes and PowerShell error records as the same channel.","Use formatted output text as the structured object passed to the next pipeline command.","Assume a missing property always throws before a filter can inspect it."],
      html:["Insert untrusted text through an HTML parser after removing only angle brackets.","Assume form-originated text is safe because the browser created the value.","Use one encoding rule interchangeably for HTML text, attributes, URLs, and JavaScript."],
      css:["Let source order override a selector with higher specificity even when origins and importance match.","Assume an ID selector has the same specificity as a class selector.","Ignore cascade layers when comparing rules from different layers."],
      verilog:["Use blocking assignment in a clocked pipeline and assume peer registers always read the pre-edge state.","Assume a missing assignment in a clocked process infers the same latch as a combinational process.","Treat asynchronous reset as sampled only on the active clock edge."],
      vhdl:["Assume signal assignment updates are immediately visible to later signal reads in the same process activation.","Assume every process is combinational even when it has a clock edge condition.","Treat an incomplete combinational assignment as a default hold without latch risk."],
      zig:["Return a slice after freeing its backing allocation with a scope-exit defer.","Assume allocator-managed memory is automatically owned by every copied slice.","Treat an allocator interface as a garbage collector that extends object lifetime."],
      solidity:["Make an external value transfer before recording the effect on the caller's balance.","Assume a reentrancy guard fixes authorization and accounting errors automatically.","Treat every external contract call as a trusted internal function call."],
      graphql:["Assume GraphQL automatically combines all resolver data access into one SQL query.","Return an unbounded nested list because clients control how much data the server computes.","Treat schema field visibility as a substitute for checking record-level authorization."]
    };
    return byTrack[id]||[];
  }
  function qualityOptions(id,correctText,sourceOptions,sourceWhy,r){
    const key=clean(correctText).toLowerCase(),candidates=[],seen=new Set([key]),strawman=/identical concepts?|interchangeable in every context|only affects formatting|every language and runtime applies the same|all language runtimes handle them identically|skip the task|change several unrelated lines|use only a happy-path|result is random|always automatically|works in every case/i;
    const add=function(text,why){text=clean(text);const k=text.toLowerCase();if(!text||seen.has(k)||strawman.test(text))return;seen.add(k);candidates.push({text:text,why:why||"This is a plausible nearby mistake, but it does not follow the stated contract."});};
    (sourceOptions||[]).forEach(function(value,i){
      if(value&&typeof value==="object")add(value.text,value.why);
      else add(value,sourceWhy&&sourceWhy[i]);
    });
    domainDistractors(id).forEach(function(text){add(text,"This is a realistic failure mode for the track, but it contradicts the specific condition asked here.");});
    conceptDistractors(id,"__none__").forEach(function(text){add(text,"This nearby concept is real, but it is not the rule being tested in this item.");});
    const fallback=["Trace each branch using the value that exists before the current operation.","Check whether this operation changes state before or after the boundary condition.","Keep input validation, state mutation, and output formatting as separate steps.","Use the declared execution order and data model rather than assuming an implicit conversion."];
    fallback.forEach(function(text){add(text,"This is a reasonable general check, but it does not answer the scenario-specific question.");});
    for(let i=candidates.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const tmp=candidates[i];candidates[i]=candidates[j];candidates[j]=tmp;}
    const selected=candidates.slice(0,3),rows=[{text:String(correctText),why:null,isCorrect:true}].concat(selected.map(function(x){return{text:x.text,why:x.why,isCorrect:false};}));
    for(let i=rows.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const tmp=rows[i];rows[i]=rows[j];rows[j]=tmp;}
    return{options:rows.map(function(x){return x.text;}),answer:rows.findIndex(function(x){return x.isCorrect;}),why:rows.map(function(x){return x.isCorrect?"This matches the lesson task or stated concept distinction.":x.why;})};
  }
  function traced(a){return{format:"trace-input",prompt:a.prompt,code:a.code||"",input:a.input,correctAnswer:a.answer,expectedDisplay:show(a.answer),
    workedTrace:a.trace||[],mentalModel:a.model||"Track the state operation by operation.",edgeCaseRule:a.edge||"Test empty input and one boundary case.",
    explanation:a.explanation||"The trace leads to the shown result.",relatedLessonId:a.lesson||null,relatedChallengeId:a.challenge||null,linkedSkillId:a.skill||a.topic};}
  function loopCode(id,lo,hi) {
    const a=String(lo),b=String(hi),z=String(hi-1),m={
      javascript:"let total=0; for(let i="+a+";i<"+b+";i++) total+=i; console.log(total);",
      typescript:"let total:number=0; for(let i="+a+";i<"+b+";i++) total+=i; console.log(total);",
      python:"total=0\nfor i in range("+a+", "+b+"):\n    total+=i\nprint(total)",
      rust:"fn main(){let mut total=0; for i in "+a+".."+b+" {total+=i;} println!(\"{total}\");}",
      go:"package main\nimport \"fmt\"\nfunc main(){total:=0; for i:="+a+";i<"+b+";i++{total+=i};fmt.Println(total)}",
      java:"class Main{public static void main(String[] a){int total=0;for(int i="+a+";i<"+b+";i++)total+=i;System.out.println(total);}}",
      php:"<?php\n$total=0; for($i="+a+";$i<"+b+";$i++){$total+=$i;} echo $total,PHP_EOL;",
      cpp:"#include <iostream>\nint main(){int total=0;for(int i="+a+";i<"+b+";++i)total+=i;std::cout<<total<<'\\n';}",
      csharp:"int total=0; for(int i="+a+";i<"+b+";i++)total+=i; Console.WriteLine(total);",
      ruby:"total=0\n("+a+"..."+b+").each{|i|total+=i}\nputs total",
      c:"#include <stdio.h>\nint main(void){int total=0;for(int i="+a+";i<"+b+";++i)total+=i;printf(\"%d\\n\",total);return 0;}",
      kotlin:"var total=0\nfor(i in "+a+" until "+b+") total+=i\nprintln(total)",
      swift:"var total=0\nfor i in "+a+"..<"+b+" {total+=i}\nprint(total)",
      dart:"var total=0; for(var i="+a+";i<"+b+";i++){total+=i;} print(total);",
      scala:"object Main extends App {var total=0; for(i <- "+a+" until "+b+") total+=i; println(total)}",
      lua:"local total=0\nfor i="+a+","+z+" do total=total+i end\nprint(total)",
      perl:"my $total=0; for my $i ("+a+".."+z+") {$total+=$i;} print \"$total\\n\";",
      haskell:"main = print (sum ["+a+".."+z+"])",
      elixir:"total=Enum.reduce("+a+".."+z+",0,fn i,acc -> i+acc end)\nIO.puts(total)",
      fsharp:"let total = ["+a+".."+z+"] |> List.sum\nprintfn \"%d\" total",
      r:"total<-0\nif ("+a+" < "+b+") for(i in "+a+":"+z+") total<-total+i\nprint(total)",
      matlab:"total=0;\nfor i="+a+":"+z+"\n total=total+i;\nend\ndisp(total)",
      bash:"total=0\nfor ((i="+a+";i<"+b+";i++)); do ((total+=i)); done\nprintf '%s\\n' \"$total\"",
      powershell:"$total=0\nfor($i="+a+";$i -lt "+b+";$i++){$total+=$i}\n$total",
      laravel:"<?php\n$total=0; for($i="+a+";$i<"+b+";$i++){$total+=$i;} echo $total,PHP_EOL;"
    };return m[id]||"";
  }
  function loopQ(id,r,ctx){
    const band=ctx.difficulty||"Medium",lo=band==="Easy"?int(r,0,2):band==="Medium"?int(r,-5,-1):int(r,-9,-2),
      n=band==="Easy"?int(r,0,4):band==="Medium"?int(r,3,6):(r()<0.15?0:int(r,7,10)),
      hi=lo+n,ans=n===0?0:(lo+hi-1)*n/2,steps=[];let s=0;
    for(let i=lo;i<hi;i++){s+=i;steps.push("i="+i+" -> total="+s);}
    steps.push("Next check has i="+hi+"; the strict condition fails.");
    return traced({topic:"loops",lesson:ctx.lesson,prompt:"Predict the printed sum in this "+courseName(id)+" snippet; the upper bound is exclusive"+(band==="Hard"?", and the range may be empty.":"."),code:loopCode(id,lo,hi),
      input:{start:lo,exclusiveStop:hi},answer:ans,trace:steps,model:"Initialization runs once; condition precedes the body; update follows the body. A strict bound excludes stop.",
      edge:band==="Easy"?"Equal bounds execute zero times; check the strict comparison before the body.":
        band==="Medium"?"Negative values still follow the same exclusive-bound invariant; do not assume a positive-only range.":
          "For an empty range, the body runs zero times and the accumulator must remain at its identity value.",explanation:"Included values sum to "+ans+"."});
  }
  function prefixQ(id,r,ctx){
    const band=ctx.difficulty||"Medium",cases=band==="Easy"?
      [{a:[1,2,1],t:3},{a:[2,1,2],t:3},{a:[0,2,1],t:2}]:band==="Medium"?
      [{a:[2,-1,2],t:3},{a:[1,-1,1],t:1},{a:[-2,3,-1,2],t:2}]:
      [{a:[],t:0},{a:[0,0,1],t:0},{a:[3,-3,3,-3],t:0},{a:[-4,2,2,-1,1],t:0}],d=pick(r,cases);
    const f=new Map([[0,1]]),steps=[];let p=0,c=0;
    d.a.forEach(function(v,i){p+=v;const hits=f.get(p-d.t)||0;c+=hits;f.set(p,(f.get(p)||0)+1);steps.push("index "+i+": prefix="+p+", earlier matches="+hits+", count="+c);});
    if(!d.a.length)steps.push("Empty input has no non-empty subarray; count is 0.");
    const code={
      javascript:"const seen=new Map([[0,1]]);let prefix=0,count=0;for(const value of values){prefix+=value;count+=seen.get(prefix-target)||0;seen.set(prefix,(seen.get(prefix)||0)+1);}",
      typescript:"const seen=new Map<number,number>([[0,1]]);let prefix=0,count=0;for(const value of values){prefix+=value;count+=seen.get(prefix-target)??0;seen.set(prefix,(seen.get(prefix)??0)+1);}",
      python:"seen={0:1};prefix=count=0\nfor value in values:\n prefix+=value\n count+=seen.get(prefix-target,0)\n seen[prefix]=seen.get(prefix,0)+1",
      rust:"let mut seen=HashMap::from([(0,1)]);let(mut prefix,mut count)=(0,0);for &v in values{prefix+=v;count+=*seen.get(&(prefix-target)).unwrap_or(&0);*seen.entry(prefix).or_insert(0)+=1;}",
      go:"seen:=map[int]int{0:1};prefix,count:=0,0;for _,v:=range values{prefix+=v;count+=seen[prefix-target];seen[prefix]++}",
      java:"Map<Integer,Long> seen=new HashMap<>();seen.put(0,1L);int prefix=0;long count=0;for(int v:values){prefix+=v;count+=seen.getOrDefault(prefix-target,0L);seen.put(prefix,seen.getOrDefault(prefix,0L)+1);}",
      php:"$seen=[0=>1];$prefix=0;$count=0;foreach($values as $v){$prefix+=$v;$count+=$seen[$prefix-$target]??0;$seen[$prefix]=($seen[$prefix]??0)+1;}",
      cpp:"unordered_map<int,long long> seen{{0,1}};int prefix=0;long long count=0;for(int v:values){prefix+=v;count+=seen[prefix-target];++seen[prefix];}",
      csharp:"var seen=new Dictionary<int,long>{{0,1}};int prefix=0;long count=0;foreach(int v in values){prefix+=v;count+=seen.GetValueOrDefault(prefix-target);seen[prefix]=seen.GetValueOrDefault(prefix)+1;}",
      ruby:"seen=Hash.new(0);seen[0]=1;prefix=count=0;values.each{|v|prefix+=v;count+=seen[prefix-target];seen[prefix]+=1}",
      c:"/* Small reference version: enumerate start and end indices. */ for(int i=0;i<n;i++){int sum=0;for(int j=i;j<n;j++){sum+=values[j];if(sum==target)count++;}}",
      kotlin:"val seen=mutableMapOf(0 to 1);var prefix=0;var count=0;for(v in values){prefix+=v;count+=seen.getOrDefault(prefix-target,0);seen[prefix]=seen.getOrDefault(prefix,0)+1}",
      swift:"var seen=[0:1];var prefix=0;var count=0;for v in values{prefix+=v;count+=seen[prefix-target,default:0];seen[prefix,default:0]+=1}",
      dart:"final seen=<int,int>{0:1};var prefix=0,count=0;for(final v in values){prefix+=v;count+=seen[prefix-target]??0;seen[prefix]=(seen[prefix]??0)+1;}",
      lua:"local seen={[0]=1};local prefix,count=0,0;for _,v in ipairs(values) do prefix=prefix+v;count=count+(seen[prefix-target] or 0);seen[prefix]=(seen[prefix] or 0)+1 end",
      perl:"my %seen=(0=>1);my($prefix,$count)=(0,0);for my $v(@values){$prefix+=$v;$count+=$seen{$prefix-$target}||0;$seen{$prefix}++;}",
      haskell:"-- Fold state is (prefix frequencies, count); seed frequencies with prefix 0 once.",
      elixir:"Enum.reduce(values,{%{0=>1},0,0},fn v,{seen,prefix,count}->prefix=prefix+v;{Map.update(seen,prefix,1,&(&1+1)),prefix,count+Map.get(seen,prefix-target,0)} end)",
      fsharp:"// Seed a Dictionary with prefix 0 -> 1; add prefix-target frequency before incrementing prefix.",
      objectivec:"NSMutableDictionary *seen=[@{@0:@1} mutableCopy]; // scan prefixes, count prior prefix-target, then increment current prefix."
    };
    return traced({topic:"prefix",lesson:ctx.lesson,prompt:"Count non-empty contiguous subarrays summing to "+d.t+"."+
      (band==="Easy"?" Values are nonnegative; verify the inclusive endpoint.":band==="Medium"?" Negative values are allowed, so a generic sliding window is unsafe.":" Trace repeated prefixes, negative values, and the empty-input boundary."),code:code[id]||"",
      input:{values:d.a,target:d.t},answer:c,trace:steps,model:"For current prefix P, each earlier prefix P-target identifies a matching subarray. Store frequencies, not only distinct sums.",
      edge:"Seed prefix 0 once to count subarrays starting at index zero. Empty input returns zero; negatives invalidate a generic sliding-window assumption.",
      explanation:"The frequency trace gives "+c+" matching subarrays."});
  }
  function bracketsQ(r,ctx){
    const sets={Easy:["()","[]","(())"],Medium:["([])","([)]","(()())"],Hard:["","([{}])","([{}])(","((([[]])))"]},
      s=pick(r,sets[ctx.difficulty]||sets.Medium),stack=[],match={")":"(","]":"[","}":"{"},trace=[];let ok=true,max=0;
    for(let i=0;i<s.length;i++){const ch=s[i];if("([{".includes(ch)){stack.push(ch);max=Math.max(max,stack.length);}else if(!stack.length||stack.pop()!==match[ch])ok=false;trace.push("index "+i+" "+ch+": stack="+stack.join("")+", valid="+ok);}
    if(stack.length)ok=false;trace.push("end: balanced="+ok+", maxDepth="+max);
    return traced({topic:"brackets",lesson:ctx.lesson,prompt:"Trace the delimiter stack for "+JSON.stringify(s)+". Return balanced and maximum opening depth.",input:s,answer:{balanced:ok,maxDepth:max},trace:trace,
      code:"Push opening tokens; a close must match the stack top; reject a close on an empty stack; require an empty stack at end.",
      model:"A stack stores unmatched openings in nesting order. Equal counts do not detect crossed pairs.",edge:"The empty string is balanced at depth zero."});
  }
  function aliasRule(id){
    const rules={javascript:"Array assignment copies a reference; both names observe mutation.",typescript:"Type annotations do not change JavaScript object identity; assignment copies the array reference.",
      python:"List assignment binds another name to the same mutable list.",rust:"Vec assignment moves ownership; the original binding cannot be used. clone creates a separate owned vector.",
      go:"Slice assignment copies its descriptor, not the backing array; element writes can be shared.",java:"Array assignment copies a reference, so element mutation is shared.",
      php:"PHP arrays have value semantics with copy-on-write.",cpp:"std::vector assignment copies elements; a reference or pointer is needed to share mutation.",
      csharp:"Array assignment copies a reference.",ruby:"Array assignment creates another reference to the same mutable array.",c:"Arrays are not assignable values; copying a pointer aliases storage.",
      kotlin:"Array assignment copies a reference.",swift:"Array has value semantics with copy-on-write.",dart:"List assignment copies a reference to the same object.",
      scala:"Immutable List values cannot be mutated through aliases.",r:"R uses copy-on-modify for ordinary vector replacement.",matlab:"Arrays behave as values, commonly implemented with copy-on-write.",
      lua:"Table assignment copies a reference.",perl:"Array assignment copies values; references can share aggregates.",haskell:"Lists are immutable persistent values.",
      elixir:"Lists are immutable; rebinding creates a new value.",fsharp:"Immutable lists cannot be changed through an alias.",
      objectivec:"NSArray is immutable; NSMutableArray references share mutation unless copied.",laravel:"PHP arrays are copy-on-write values; Eloquent model objects remain shared object instances.",
      bash:"Bash arrays are shell variables; explicit element copies are separate, while subshell changes do not propagate to the parent.",
      powershell:"Assigning a mutable .NET List copies its object reference; both variables can mutate the same list."};
    return rules[id]||"The language's assignment and mutability rules decide whether state is copied or shared.";
  }
  function aliasCode(id){
    const map={
      javascript:"const first=[1]; const second=first; second.push(2); // first becomes [1,2]",
      typescript:"const first:number[]=[1]; const second=first; second.push(2); // shared array",
      python:"first=[1]; second=first; second.append(2) # first becomes [1, 2]",
      rust:"let first=vec![1]; let second=first; // first moved; use second",
      go:"first:=[]int{1}; second:=first; second[0]=2 // shared backing array",
      java:"int[] first={1}; int[] second=first; second[0]=2; // first[0] is 2",
      php:"$first=[1]; $second=$first; $second[]=2; // first remains [1]",
      cpp:"std::vector<int> first{1}; auto second=first; second.push_back(2); // independent vector",
      csharp:"int[] first={1}; int[] second=first; second[0]=2; // first[0] is 2",
      ruby:"first=[1]; second=first; second << 2 # first becomes [1, 2]",
      c:"int data[1]={1}; int *first=data; int *second=first; second[0]=2; // aliases",
      kotlin:"val first=mutableListOf(1); val second=first; second.add(2) // shared",
      swift:"var first=[1]; var second=first; second.append(2) // value semantics",
      dart:"final first=<int>[1]; final second=first; second.add(2); // shared",
      scala:"val first=List(1); val second=first; val next=second :+ 2 // immutable",
      r:"first <- c(1,2); second <- first; second[1] <- 9 # copy-on-modify",
      matlab:"first=[1 2]; second=first; second(1)=9; % first remains unchanged",
      lua:"local first={1}; local second=first; second[1]=2 -- shared table",
      perl:"my @first=(1); my @second=@first; push @second,2; # copied values",
      haskell:"let first = [1,2]; second = first ++ [3] -- immutable",
      elixir:"first = [1,2]; second = [3 | first] # immutable",
      fsharp:"let first = [1;2]; let second = 3 :: first // immutable list",
      objectivec:"NSMutableArray *first=[NSMutableArray arrayWithObject:@1]; NSMutableArray *second=first; [second addObject:@2];",
      laravel:"$first = ['count' => 1]; $second = $first; $second['count'] = 2; // PHP array values",
      bash:"first=(red blue); second=(\"$" + "{first[@]}\"); second[0]=green # separate arrays",
      powershell:"$first=[System.Collections.Generic.List[int]]::new(); $first.Add(1); $second=$first; $second.Add(2)"
    };
    return map[id]||"";
  }
  function aliasQ(id,r,ctx){
    const right=aliasRule(id),wrong=id==="rust"?"Assignment implicitly deep-clones every Vec.":"Assignment always deep-copies all nested collections.";
    let code=aliasCode(id),prompt="Which statement correctly describes collection assignment in "+courseName(id)+"?",model=right,
      trace=["Create the first binding.","Apply the language's assignment rule.","Consider mutation or later use of the original name."],edge="A shallow copy can still share nested objects.";
    if(ctx.difficulty==="Medium"&&(id==="javascript"||id==="typescript"))code="const first = [1];\nconst second = first;\nsecond.push(2);";
    else if(ctx.difficulty==="Medium"&&id==="python")code="first = [1]\nsecond = first\nsecond.append(2)";
    if(ctx.difficulty==="Medium"){
      prompt="After direct assignment, which names observe the mutation?";
      trace=["The second binding is assigned from the first.","The language's collection assignment rule determines aliasing.","Mutation through the second name is observed according to that rule."];
    }
    if(ctx.difficulty==="Hard"&&(id==="javascript"||id==="typescript"))return traced({topic:"alias",lesson:ctx.lesson,
      prompt:"After these operations, return [original.items, shallow.items, deep.items].",
      code:"const original = { items: [1] };\nconst shallow = { ...original };\nconst deep = { ...original, items: [...original.items] };\nshallow.items.push(2);",
      input:{original:{items:[1]}},answer:[[1,2],[1,2],[1]],trace:["Object spread makes a new outer object for shallow.","Its items property still references original.items.","The second spread also copies the nested array for deep.","Mutating shallow.items changes original.items and shallow.items, but not deep.items."],
      model:"Shallow copies duplicate one container layer; nested references are shared unless copied explicitly.",edge:"This example copies only the shown array layer; deeper nested objects could still be shared."});
    if(ctx.difficulty==="Hard"&&id==="python")return traced({topic:"alias",lesson:ctx.lesson,
      prompt:"After these operations, return [original['items'], shallow['items'], deep['items']].",
      code:"original = {'items': [1]}\nshallow = original.copy()\ndeep = {'items': original['items'].copy()}\nshallow['items'].append(2)",
      input:{original:{items:[1]}},answer:[[1,2],[1,2],[1]],trace:["dict.copy() duplicates the outer dictionary only.","The nested list remains shared between original and shallow.","deep explicitly receives a separate list.","Appending through shallow changes the first two views only."],
      model:"Python's shallow dictionary copy preserves references to nested objects; copy each mutable layer that must be independent.",edge:"A manual one-level copy does not recursively clone a deeper object graph."});
    if(ctx.difficulty==="Hard"){
      prompt="Which statement correctly predicts whether mutation is visible through aliases and what a shallow copy leaves shared?";
      trace=["Identify the value/reference model.","Count the levels copied.","Trace mutation through every binding that still reaches the same mutable object."];
      model=right+" A shallow copy separates only the outer container.";
      edge="Check aliasing at every nested mutable layer; one outer copy does not prove deep independence.";
    }
    const arr=[right,wrong,"A type annotation alone determines runtime object identity.","Copy-on-write or structural sharing means every mutation is always isolated."],ix=0;
    return mcq({topic:"alias",lesson:ctx.lesson,prompt:prompt,code:code,
      options:arr,answer:ix,why:arr.map(function(x){return x===right?right:"This confuses a language's value/reference rule with a separate copy strategy or type declaration.";}),
      trace:trace,model:model,edge:edge});
  }
  function logicCode(id){
    const code={python:"guard and read_value()",ruby:"guard && read_value",bash:"[[ $guard ]] && read_value",
      powershell:"if ($guard) { Read-Value }",elixir:"guard and read_value()",haskell:"guard && readValue",
      lua:"guard and read_value()",r:"isTRUE(guard) && read_value()",matlab:"guard && readValue()"};
    return code[id]||"guard && readValue()";
  }
  function logicQ(id,ctx,r){
    const hard=ctx.difficulty==="Hard",medium=ctx.difficulty==="Medium",
      e=hard?"With guard=false, the right-side mutation is skipped and its call count stays zero.":
        medium?"A false guard prevents the potentially null property access on the right from running.":
          "A false left operand of && skips evaluation of the right operand.";
    return mcq({topic:"logic",lesson:ctx.lesson,prompt:hard?"Trace the side effect in this short-circuit expression. If guard is false and calls starts at 0, what is calls after evaluation?":"Which statement correctly describes short-circuit evaluation in "+courseName(id)+"?",
      code:hard?"guard && record_call()\n// record_call increments calls and returns true\n// conceptual fragment; guard is false":"guard"+(medium?" && object.value":" && read_value()"),
      input:hard?{guard:false,callsBefore:0}:undefined,
      options:[e,"The right operand runs first, then its result is combined with guard.","Short-circuit operators always normalize the result to a Boolean.","A skipped operand still performs its side effects before being discarded."],answer:0,
      why:[e,"Evaluation proceeds left to right; a decisive left operand prevents the right call.","Some languages return an operand value rather than a normalized Boolean.","Skipped means not evaluated, so no side effect occurs."],
      trace:hard?["Evaluate guard: false.","The conjunction is already false, so record_call() is not invoked.","calls remains 0."]:[e,"The right operand runs only if the left-hand result requires it."],model:"Short-circuit operators evaluate left to right and may skip the right operand entirely.",edge:"Do not replace a guard with a non-short-circuit operator around a dereference or side effect."});
  }
  function complexityQ(ctx,r){
    const bound=pick(r,[8,16,32]);
    if(ctx.difficulty==="Easy")return mcq({topic:"complexity",lesson:ctx.lesson,prompt:"A loop visits each of n items once and performs constant work per item. What is the total time complexity?",
      code:"for each item in input:\n    perform constant work",options:["O(n)","O(1)","O(log n)","O(n squared)"],answer:0,
      why:["The body runs n times with constant work per iteration.","The work scales with the number of items.","There is no repeated halving or doubling search.","There is no nested n-sized work."],
      trace:["There are n iterations.","Each iteration costs O(1).","Total is n times constant work: O(n)."],model:"Count how many times the dominant operation executes as input size grows.",edge:"State whether the measured resource is time or additional space."});
    if(ctx.difficulty==="Hard")return mcq({topic:"complexity",lesson:ctx.lesson,prompt:"The outer loop visits each integer i with 0 <= i < n. For each i, the inner loop visits each integer j with i <= j < n once. What is total time?",
      code:"for i = 0; i < n; i++:\n    for j = i; j < n; j++:\n        constant_work()",input:{n:bound},options:["O(n squared)","O(n log n)","O(n cubed)","O(n)"],answer:0,
      why:["The inner counts are n, n-1, ..., 1, summing to n(n+1)/2.","The inner loop advances one item at a time, not geometrically.","There are only two nested dimensions.","The total number of body executions grows quadratically."],
      trace:["For i=0, inner work is n.","For i=1, inner work is n-1.","Continue to 1; sum n+(n-1)+...+1=n(n+1)/2.","Drop constants and lower-order terms: O(n^2)."],model:"A triangular nested loop still has a quadratic sum; derive the summation rather than multiplying only the maximum loop lengths blindly.",edge:"If the inner loop halves its range, derive the sum of per-iteration costs separately."});
    return mcq({topic:"complexity",lesson:ctx.lesson,prompt:"There are n outer iterations. Each inner loop starts j=1 and doubles j until j >= n. What is total time?",
      code:"Pseudocode example with n="+bound+":\nfor each of n items:\n    j=1\n    while j<n: j=j*2",options:["O(n log n)","O(n squared)","O(log n)","O(n)"],answer:0,
      why:["Doubling takes logarithmically many steps per outer item.","The inner loop doubles rather than increments through n.","This omits the n outer loop.","This omits the logarithmic inner loop."],
      trace:["For n="+bound+", j doubles until the next value reaches the bound, requiring about log2(n) body iterations.","There are n outer iterations.","The costs multiply to n log n."],model:"A doubling loop is logarithmic; nesting it inside n iterations multiplies the costs.",
      edge:"The loop uses O(1) auxiliary space; state whether input storage is included."});
  }
  function divisionQ(id,ctx){
    if(ctx.difficulty==="Hard"){
      if(id==="javascript"||id==="typescript")return traced({topic:"division",lesson:ctx.lesson,prompt:"In the JavaScript Number runtime, what is `9007199254740992 + 1`?",code:"9007199254740992 + 1",input:{left:9007199254740992,right:1},answer:9007199254740992,
        trace:["The integer is at the IEEE-754 binary64 safe-integer boundary.","The next mathematical integer is not exactly representable in this spacing.","The Number result rounds to 9007199254740992."],model:"JavaScript Number uses IEEE-754 binary64; integers above Number.MAX_SAFE_INTEGER are not all exactly representable.",edge:"Use BigInt for exact integer arithmetic outside the safe-integer range; Number and BigInt cannot be mixed implicitly."});
      if(id==="python")return traced({topic:"division",lesson:ctx.lesson,prompt:"What exact integer does Python compute for 2 ** 63?",code:"2 ** 63",input:{exponent:63},answer:9223372036854775808,
        trace:["Python int has arbitrary precision limited by available memory.","2 raised to 63 is 9223372036854775808.","No fixed-width signed overflow occurs for this integer operation."],model:"Python integers grow to arbitrary precision rather than wrapping at a fixed machine width.",edge:"Large integer operations consume time and memory; C extensions and external storage may still impose fixed-width limits."});
      if(id==="java")return traced({topic:"division",lesson:ctx.lesson,prompt:"What does Java int division produce for Integer.MIN_VALUE / -1?",code:"Integer.MIN_VALUE / -1",input:{value:"Integer.MIN_VALUE"},answer:-2147483648,
        trace:["The mathematical quotient is 2147483648, outside the int range.","Java integer arithmetic overflows silently for this operation.","The 32-bit result is Integer.MIN_VALUE (-2147483648)."],model:"Java integer division truncates toward zero; signed overflow wraps to the representable two's-complement result, except division by zero throws.",edge:"If overflow must be detected, use checked arithmetic APIs or a wider type and validate bounds."});
      if(id==="rust")return traced({topic:"division",lesson:ctx.lesson,prompt:"What does `checked_div` return for the signed overflow case i32::MIN / -1?",code:"i32::MIN.checked_div(-1)",input:{numerator:"i32::MIN",denominator:-1},answer:"None",
        trace:["The mathematical quotient is not representable in i32.","checked_div detects the exceptional overflow case.","It returns None rather than producing a quotient."],model:"Rust's checked integer arithmetic reports operations that cannot be represented using Option results.",edge:"Unchecked division overflow behavior can panic; use checked or explicitly wrapping/saturating APIs when that policy is intended."});
      if(id==="c"||id==="cpp")return mcq({topic:"division",lesson:ctx.lesson,prompt:"Under the C/C++ signed integer rules, what is the status of INT_MIN / -1 when the mathematical quotient is not representable?",code:"INT_MIN / -1",options:["Undefined behavior because the quotient is not representable in the signed result type.","Guaranteed wrap to INT_MIN on every conforming compiler.","Guaranteed result 0.","A portable exception is thrown by the language runtime."],answer:0,
        why:["The signed quotient cannot be represented; the language does not guarantee wraparound for this case.","Signed overflow is not portably defined as wraparound in C or C++.","Zero is not the mathematical quotient.","C and C++ do not mandate a portable exception for this expression."],trace:["Compute the mathematical result.","Check whether it fits in the signed type.","It does not; this case has undefined behavior."],model:"Signed integer overflow and division corner cases require explicit range checks; do not assume hardware wraparound defines language behavior.",edge:"Guard the minimum-value divided by negative one before evaluating the expression."});
    }
    const rules={python:"7 / 2 is 3.5; 7 // 2 is 3.",javascript:"7 / 2 is 3.5.",typescript:"JavaScript runtime division makes 7 / 2 equal 3.5.",
      php:"Ordinary PHP numeric division gives 3.5.",ruby:"Integer / Integer gives 3; Float operands give 3.5.",rust:"Integer operands give quotient 3; floating operands give 3.5.",
      go:"Integer operands give quotient 3; floating operands give 3.5.",java:"Integer operands give quotient 3; floating operands give 3.5.",cpp:"Integer operands give quotient 3; floating operands give 3.5.",
      c:"Integer operands give quotient 3; floating operands give 3.5.",csharp:"Integer operands give quotient 3; floating operands give 3.5.",kotlin:"Int operands give quotient 3; floating operands give 3.5.",
      swift:"Integer operands give quotient 3; Double operands give 3.5.",dart:"/ gives 3.5; ~/ gives integer division.",scala:"Int operands give quotient 3; Double gives 3.5.",
      r:"Numeric division gives 3.5.",matlab:"Ordinary numeric division gives 3.5.",lua:"Lua 5.3+ / gives 3.5 and // is floor division.",
      perl:"Ordinary numeric / gives 3.5.",haskell:"Int div gives 3; Double / gives 3.5.",elixir:"/ gives 3.5; div(7,2) gives integer division.",
      fsharp:"Int operands use integer division; floating operands give 3.5.",objectivec:"Integer operands give quotient 3; floating operands give 3.5.",
      powershell:"PowerShell numeric division generally gives 3.5.",bash:"Bash arithmetic expansion uses integer division, so the result is 3."};
    const rule=rules[id]||"Division depends on operand type and operator.",integer=/quotient 3|gives 3|is 3[.;]/i.test(rule),ans=integer?"3":"3.5";
    return traced({topic:"division",lesson:ctx.lesson,prompt:"For the usual operand types in "+courseName(id)+", predict 7 divided by 2.",code:id==="bash"?"$((7/2))":id==="haskell"?"div (7 :: Int) 2":"7 / 2",
      input:{left:7,right:2},answer:ans,trace:[rule,"Result: "+ans+"."],model:"Operand types and operator choice control whether the fractional part is preserved.",
      edge:"For negative operands, test whether division truncates toward zero or rounds down."});
  }
  function sqlQ(topic,r,ctx){
    if(topic==="sqlJoin"){
      if(ctx.difficulty!=="Easy"){
        const cs=[{id:1,name:"Ari"},{id:2,name:"Bo"},{id:3,name:"Cy"}],
          os=[{id:11,customerId:1,status:"paid",amount:5},{id:12,customerId:1,status:"pending",amount:9},{id:13,customerId:3,status:"paid",amount:5}],
          counts=cs.map(function(c){return[c.id,os.filter(function(o){return o.customerId===c.id&&o.status==="paid";}).length];}),
          ans=counts.filter(function(x){return x[1]>=1;});
        return traced({topic:"sqlJoin",lesson:ctx.lesson,prompt:ctx.difficulty==="Hard"?
          "Return [customer_id, paid_count] after LEFT JOIN, GROUP BY, and HAVING COUNT(o.id) >= 1. Preserve customers in the join, then apply HAVING.":
          "Return [customer_id, paid_count] after the LEFT JOIN and GROUP BY, keeping only groups with at least one paid order.",
          code:"SELECT c.id, COUNT(o.id) AS paid_count\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id AND o.status = 'paid'\nGROUP BY c.id\nHAVING COUNT(o.id) >= 1\nORDER BY c.id;",input:{customers:cs,orders:os},answer:ans,
          trace:["LEFT JOIN matches paid orders while retaining every customer before grouping.","Ari has one paid match; Bo has a NULL-extended order row; Cy has one paid match.","COUNT(o.id) is 1, 0, 1 because COUNT ignores the NULL key.","HAVING removes Bo's completed group; output is [[1,1],[3,1]]."],
          model:"JOIN determines row multiplicity; GROUP BY forms groups; HAVING filters those groups after aggregation.",
          edge:"A right-table filter in WHERE would remove unmatched rows before grouping; use ON when unmatched parents must remain.",explanation:"The surviving groups are customer 1 and customer 3."});
      }
      const names=pick(r,[["Ari","Bo","Cy"],["Inez","Jo","Kai"]]),cs=[{id:1,name:names[0]},{id:2,name:names[1]},{id:3,name:names[2]}],
        os=[{id:11,customerId:1,status:"paid"},{id:12,customerId:1,status:"pending"},{id:13,customerId:3,status:"paid"}];
      const ans=cs.map(function(c){return[c.name,os.filter(function(o){return o.customerId===c.id&&o.status==="paid";}).length];});
      return traced({topic:"sqlJoin",lesson:ctx.lesson,prompt:"Predict exact [customer, paid_count] rows in id order. Every customer stays, including those with no paid order.",
        code:"SELECT c.name, COUNT(o.id) AS paid_count\nFROM customers c\nLEFT JOIN orders o ON o.customer_id=c.id AND o.status='paid'\nGROUP BY c.id,c.name ORDER BY c.id;",
        input:{customers:cs,orders:os},answer:ans,
        trace:["LEFT JOIN preserves every customer.","The status condition in ON limits matches.","Bo has no match; COUNT(o.id) ignores the NULL-extended key and returns zero."],
        model:"ON controls right-side matching; WHERE filters after the outer join. COUNT(non-null key) yields zero for an unmatched row.",
        edge:"Moving a right-side condition from ON to WHERE can remove unmatched rows."});
    }
    if(topic==="sqlHaving"){
      const rows=pick(r,[
        [{category:"A",amount:2},{category:"A",amount:null},{category:"A",amount:2},{category:"B",amount:5},{category:"B",amount:null},{category:"C",amount:null}],
        [{category:"A",amount:1},{category:"A",amount:1},{category:"B",amount:4},{category:"B",amount:null},{category:"C",amount:9}]
      ]);
      const groups={};rows.forEach(function(x){if(!groups[x.category])groups[x.category]=[];groups[x.category].push(x.amount);});
      const ans=Object.keys(groups).sort().filter(function(k){return groups[k].filter(function(v){return v!==null;}).length>=2;})
        .map(function(k){return[k,groups[k].length,groups[k].filter(function(v){return v!==null;}).length];});
      return traced({topic:"sqlHaving",lesson:ctx.lesson,prompt:"Which exact [category, row_count, known_amount_count] rows survive GROUP BY category HAVING COUNT(amount) >= 2? Rows may repeat and amount may be NULL.",
        code:"SELECT category, COUNT(*) AS row_count, COUNT(amount) AS known_count\nFROM payments\nGROUP BY category\nHAVING COUNT(amount) >= 2\nORDER BY category;",
        input:rows,answer:ans,trace:Object.keys(groups).sort().map(function(k){return k+": rows="+groups[k].length+", COUNT(amount)="+groups[k].filter(function(v){return v!==null;}).length+(groups[k].filter(function(v){return v!==null;}).length>=2?" -> keep":" -> remove");}),
        model:"WHERE filters input rows before grouping; HAVING filters completed groups. COUNT(expression) ignores NULL while COUNT(*) counts rows.",
        edge:"A group with duplicate rows still counts each row. Do not confuse COUNT(*) with COUNT(nullable_column)."});
    }
    if(topic==="sqlGroup"){
      const vals=ctx.difficulty==="Easy"?pick(r,[[4,4,9],[2,5,8]]):pick(r,[[4,null,4,9],[null,null,3,3,8]]),known=vals.filter(function(x){return x!==null;}).length;
      return mcq({topic:"sqlGroup",lesson:ctx.lesson,prompt:"For amount values "+show(vals)+", what do COUNT(*) and COUNT(amount) return?",
        code:"SELECT COUNT(*), COUNT(amount) FROM payments;",options:["["+vals.length+", "+known+"]","["+known+", "+known+"]","["+vals.length+", "+vals.length+"]","[NULL, "+known+"]"],answer:0,
        why:["COUNT(*) counts rows; COUNT(amount) ignores NULL.","COUNT(*) still includes rows whose amount is NULL.","COUNT(amount) excludes NULL.","COUNT returns an integer count."],
        trace:["Rows = "+vals.length+".","Known amounts = "+known+"."],model:"COUNT(*) counts rows, while COUNT(expression) counts non-NULL results.",
        edge:"Use IS NULL to find missing values; equality with NULL evaluates to UNKNOWN."});
    }
    if(topic==="sqlWindow"){
      const rows=ctx.difficulty==="Easy"?pick(r,[[["A",90],["B",80],["C",70]],[["A",7],["B",5],["C",2]]]):pick(r,[[["A",90],["B",90],["C",80]],[["A",7],["B",5],["C",5],["D",1]]]),
        sorted=rows.slice().sort(function(a,b){return b[1]-a[1];});let rank=0,prev=null;
      const ans=sorted.map(function(row,i){if(row[1]!==prev)rank=i+1;prev=row[1];return[row[0],row[1],rank];});
      return traced({topic:"sqlWindow",lesson:ctx.lesson,prompt:"Predict [name, score, rank] using RANK() OVER (ORDER BY score DESC). Ties share rank and leave a gap.",
        code:"SELECT name, score, RANK() OVER (ORDER BY score DESC) AS place\nFROM results ORDER BY score DESC, name;",input:rows,answer:ans,
        trace:ans.map(function(row){return row[0]+" score "+row[1]+" -> rank "+row[2];}),
        model:"RANK gives ties the same rank and leaves gaps; DENSE_RANK has no gaps; ROW_NUMBER is unique.",
        edge:"A final ORDER BY tie-breaker stabilizes display; it does not change ties unless also added to the window ordering."});
    }
    return mcq({topic:"sqlJoin",lesson:ctx.lesson,prompt:"Orders with amounts 10 and 7 are joined to lines; the first order has two lines. What does SUM(order.amount) see after joining?",
      code:"SELECT SUM(o.amount) FROM orders o JOIN order_lines l ON l.order_id=o.id;",
      options:["27; join fanout duplicates the first order amount.","17; SUM deduplicates by primary key.","10; only the first row is counted.","NULL; aggregates cannot use joins."],answer:0,
      why:["The post-join rows are 10, 10, and 7.","SUM does not know order identity automatically.","Every joined row contributes.","SQL aggregates support joined rows."],
      trace:["Order 1 appears twice after the two line matches.","Order 2 appears once.","10 + 10 + 7 = 27."],
      model:"Join cardinality changes before aggregation; aggregate at the intended grain or pre-aggregate.",
      edge:"SUM(DISTINCT amount) is not a general fix because separate orders may share an amount."});
  }
  function plcQ(topic,r,ctx){
    if(topic==="plcSeal"){
      const start=r()<0.5,prior=r()<0.5;
      return mcq({topic:"plcSeal",lesson:ctx.lesson,prompt:"During this scan, Start_PB is "+String(start).toUpperCase()+", Motor_Run from the prior scan is "+String(prior).toUpperCase()+", and Stop_NC is FALSE because the NC circuit is open. What should Motor_Run become?",
      code:"Motor_Run := Stop_NC AND (Start_PB OR Motor_Run);",
      options:["FALSE; the healthy-stop permissive gates both start and seal paths.","TRUE; Start always overrides Stop.","Retain the previous output because inputs are read after logic.","An open wire is indistinguishable from a healthy NC circuit."],answer:0,
      why:["NC wiring normally reads TRUE when healthy; FALSE removes the run permissive.","The stop condition is in series and dominates start.","Inputs are snapshotted before logic and outputs commit after logic.","An open circuit is detected as unhealthy, even though the program cannot identify its physical cause alone."],
      trace:["Input image is captured before logic: Start_PB="+start+", Motor_Run(previous)="+prior+", Stop_NC=FALSE.","Evaluate Stop_NC AND (Start_PB OR Motor_Run): the outer AND is FALSE.","Commit Motor_Run=FALSE at the end of the scan."],
      model:"A scan snapshots inputs, evaluates logic top-to-bottom, then commits outputs. NC Stop is TRUE when healthy and FALSE on stop/open circuit.",
      edge:"Multiple coils writing one output can overwrite each other in scan order; use one authoritative assignment.",input:{Start_PB:start,Motor_Run_previous:prior,Stop_NC:false}});
    }
    if(topic==="plcDouble"){
      const start=r()<0.5,previous=!start;
      return traced({topic:"plcDouble",lesson:ctx.lesson,prompt:"Both rungs execute in this order with Start_PB="+String(start).toUpperCase()+", Stop_NC=TRUE, Motor_Run initially "+String(previous).toUpperCase()+", and Auto_Mode=FALSE. What is the committed output, and what did the second coil do?",
      code:"VAR\n    Start_PB, Stop_NC, Auto_Mode, Motor_Run : BOOL;\nEND_VAR\n(* Rung 1: seal-in *)\nMotor_Run := Stop_NC AND (Start_PB OR Motor_Run);\n(* Rung 2: unintended second coil *)\nMotor_Run := Auto_Mode;",
      input:{Start_PB:start,Stop_NC:true,Motor_Run_previous:previous,Auto_Mode:false},answer:{afterRung1:true,afterRung2:false,committedOutput:false},
      trace:["Input image: Start="+String(start)+", Stop_NC=TRUE, Auto_Mode=FALSE; initial Motor_Run="+String(previous)+".","Rung 1 writes TRUE because either Start or the seal contact is TRUE.","Rung 2 writes FALSE to the same output; the later write overwrites rung 1.","Output image commits FALSE at scan end."],
      model:"Logic executes in order against the input image and internal state. Multiple writes to one output can make later logic overwrite earlier logic.",
      edge:"Use one authoritative coil/assignment per output or an explicitly designed set/reset structure."});
    }
    if(topic==="plcTimer"){
      if(ctx.difficulty==="Easy")return traced({topic:"plcTimer",lesson:ctx.lesson,
        prompt:"R_TRIG samples Sensor_In on each scan. The input changes FALSE then TRUE. What are Q values for scans 1 and 2?",
        code:"Edge(CLK := Sensor_In);\n(* Q is TRUE only on a sampled FALSE-to-TRUE transition. *)",
        input:{scans:[{Sensor_In:false},{Sensor_In:true}]},answer:[false,true],
        trace:["Scan 1: CLK=FALSE and prior sample was FALSE, so Q=FALSE.","Scan 2: CLK changes FALSE to TRUE, so Q=TRUE for this scan only."],
        model:"R_TRIG compares the current sampled CLK with its previous sampled value and emits a one-scan pulse on a rising edge.",
        edge:"If CLK stays TRUE, Q becomes FALSE on the next scan; a short physical pulse can be missed between input samples."});
      if(ctx.difficulty==="Hard"){
        const pt=500,scans=[{sensor:false,enable:true},{sensor:true,enable:true},{sensor:true,enable:false},{sensor:false,enable:true},{sensor:true,enable:false}],
          edge=scans.map(function(x,i){return i>0&&x.sensor&&!scans[i-1].sensor;}),
          conditionalEt=[250,500,500,750,750],conditionalQ=conditionalEt.map(function(x){return x>=pt;}),
          unconditionalEt=[250,500,0,250,0],unconditionalQ=unconditionalEt.map(function(x){return x>=pt;});
        return traced({topic:"plcTimer",lesson:ctx.lesson,prompt:"Trace five scans with PT=500 ms and 250 ms per timer call. R_TRIG runs every scan. Compare a TON called only inside IF Enable_Branch with an unconditional TON(IN := Enable_Branch). Return final [R_TRIG.Q, conditional ET, conditional Q, unconditional ET, unconditional Q].",
          code:"VAR\n    Edge : R_TRIG;\n    Buggy, Fixed : TON;\nEND_VAR\nEdge(CLK := Sensor_In);\nIF Enable_Branch THEN\n    Buggy(IN := TRUE, PT := T#500ms);\nEND_IF;\nFixed(IN := Enable_Branch, PT := T#500ms);",
          input:{scans:scans},answer:[edge[4],conditionalEt[4],conditionalQ[4],unconditionalEt[4],unconditionalQ[4]],
          trace:scans.map(function(x,i){return"Scan "+(i+1)+": Sensor_In="+x.sensor+", Enable="+x.enable+", R_TRIG.Q="+edge[i]+", conditional TON ET="+conditionalEt[i]+" ms/Q="+conditionalQ[i]+", unconditional TON ET="+unconditionalEt[i]+" ms/Q="+unconditionalQ[i]+".";}),
          model:"R_TRIG updates every scan and pulses only on a sampled rising edge. A skipped TON call does not pass IN=FALSE; the conditional instance can retain stale ET/Q, while an unconditional TON call with IN=FALSE resets its state.",
          edge:"Elapsed-time accumulation depends on the runtime's task timing and timer resolution; this model explicitly assumes 250 ms per called scan and a 500 ms preset."});
      }
      const pt=pick(r,[500,750]),q=pt<=500;
      return traced({topic:"plcTimer",lesson:ctx.lesson,prompt:"Trace this conditionally called TON through scan 4. R_TRIG samples Sensor_In every scan; PT="+pt+" ms; each timer call adds 250 ms. Enable is false on scans 3–4.",
      code:"VAR\n    Edge : R_TRIG;\n    Timer : TON;\nEND_VAR\nEdge(CLK := Sensor_In);\nIF Enable_Branch THEN\n    Timer(IN := TRUE, PT := T#"+pt+"ms);\nEND_IF;",
      input:{scans:[{sensor:false,enable:true},{sensor:true,enable:true},{sensor:true,enable:false},{sensor:false,enable:false}]},
      answer:{rTrigQ:false,tonEtMs:500,tonQ:q,timerCall:"skipped on scans 3 and 4"},
      trace:["Scan 1: edge Q=FALSE; Timer called, ET=250, Q=FALSE.","Scan 2: rising edge makes Edge.Q TRUE for this scan; Timer ET=500, Q="+q+".",
        "Scan 3: edge Q=FALSE; branch skips Timer; typical cyclic block retains ET=500/Q="+q+".","Scan 4: edge Q=FALSE; Timer remains uncalled and stale at ET=500/Q="+q+".",
        "An unconditional TON call with IN=Enable_Branch sees FALSE on scan 3 and resets ET/Q."],
      model:"R_TRIG compares sampled CLK with its prior sampled value. A function block only updates when invoked; skipped calls can leave outputs stale on typical cyclic runtimes.",
      edge:"Runtime scheduling details vary. Call TON each scan and pass IN=FALSE to reset; never equate an omitted call with a false input."});
    }
    if(topic==="plcAnalog"){
      const ma=pick(r,[0,3.5,6,12,18.5,21.5]),prior=pick(r,[false,true]),fault=ma<3.6||ma>20.5,
        raw=Math.max(0,Math.min(27648,Math.round(ma/20*27648))),level=Math.max(0,Math.min(100,(ma-4)/16*100));
      const pump=fault?false:level<30?true:level>=70?false:prior;
      return traced({topic:"plcAnalog",lesson:ctx.lesson,prompt:"For Sensor_mA="+ma.toFixed(1)+" and prior Pump_On="+prior+", calculate raw ADC, clamped level, fault, and final pump. This example maps 0–20 mA to 0–27648 with nearest rounding.",
        code:"raw := ROUND(Sensor_mA / 20.0 * 27648.0);\nlevel := LIMIT(0.0, (Sensor_mA - 4.0) / 16.0 * 100.0, 100.0);\nSensor_Fault := Sensor_mA < 3.6 OR Sensor_mA > 20.5;",
        input:{Sensor_mA:ma,Pump_On_previous:prior},answer:{rawADC:raw,levelPercent:Number(level.toFixed(2)),Sensor_Fault:fault,Pump_On:pump},
        trace:["Raw round("+ma.toFixed(1)+" / 20 * 27648) = "+raw+".","Level clamp((mA-4)/16*100) = "+level.toFixed(2)+"%.","Under 3.6 or over 20.5 mA fault = "+fault+".",
          fault?"Fault forces pump OFF.":level<30?"Below 30% starts pump.":level>=70?"At/above 70% stops pump.":"Inside deadband retains prior pump state "+prior+"."],
        model:"Scale the live-zero 4–20 mA range separately from the raw 0–20 mA ADC range, detect faults, then apply hysteresis.",
        edge:"0 mA wire break is a fault, not a valid empty level; fault handling forces a defined safe state."});
    }
    const firstFault=pick(r,["LEVEL_HIGH","COMMS_LOST"]);
    const seq=[{start:true,safety:true,high:false,comms:false,reset:false},
      {start:false,safety:true,high:firstFault==="LEVEL_HIGH",comms:firstFault==="COMMS_LOST",reset:false},
      {start:false,safety:false,high:firstFault!=="LEVEL_HIGH",comms:firstFault!=="COMMS_LOST",reset:false},
      {start:false,safety:true,high:false,comms:false,reset:false},
      {start:false,safety:true,high:false,comms:false,reset:true},{start:false,safety:true,high:false,comms:false,reset:false},
      {start:true,safety:true,high:false,comms:false,reset:false}];
    let state="IDLE",first="NONE",prev=false;const traceRows=[];
    seq.forEach(function(x,i){const rising=x.start&&!prev;
      if(state!=="FAULTED"){const cause=!x.safety?"SAFETY_RELAY":x.high?"LEVEL_HIGH":x.comms?"COMMS_LOST":null;
        if(cause){if(first==="NONE")first=cause;state="FAULTED";}else if(state==="IDLE"&&rising)state="PURGE";else if(state==="PURGE")state="MIX";else if(state==="MIX")state="DRAIN";else if(state==="DRAIN")state="IDLE";
      }else if(x.reset&&x.safety){state="IDLE";first="NONE";}
      prev=x.start;traceRows.push("Scan "+(i+1)+": State="+state+", First_Out="+first+", SafetyRelay_OK="+x.safety+", Reset="+x.reset+", Start="+x.start+".");
    });
    return{format:"incident-decision",prompt:"A batch controller gets "+firstFault+" first, then another fault and a safety-relay feedback drop. Select the safe recovery and all required conditions. State logic makes at most one transition per scan.",
      code:"CASE State OF\n  IDLE: IF Start_Rising THEN State := PURGE; END_IF;\n  PURGE: State := MIX;\n  MIX: State := DRAIN;\n  DRAIN: State := IDLE;\n  FAULTED: IF Reset_PB AND SafetyRelay_OK THEN State := IDLE; END_IF;\nEND_CASE;",
      input:{scans:seq},incident:{timeline:seq.map(function(x,i){return"Scan "+(i+1)+": "+show(x);}),priority:"The first non-simultaneous trip cause latches; later trips do not overwrite it."},
      decisionOptions:[{id:"safe-reset",text:"Keep actuators off; require healthy relay and deliberate reset, then a fresh Start rising edge."},
        {id:"auto",text:"Resume as soon as SafetyRelay_OK becomes TRUE."},{id:"overwrite",text:"Replace First_Out with every newer fault."},{id:"ignore",text:"Ignore safety relay feedback in standard control."}],
      rubric:[{id:"off",text:"Actuators remain off while faulted."},{id:"first",text:"First_Out preserves the earliest cause."},{id:"reset",text:"Healthy feedback alone does not reset."},{id:"edge",text:"After reset, require a fresh Start edge."}],
      correctAnswer:{decision:"safe-reset",factors:["off","first","reset","edge"]},expectedDisplay:"safe-reset; preserve first cause; reset with healthy feedback; require a new Start edge",
      workedTrace:traceRows,mentalModel:"The state branch uses the state at scan start, so at most one transition occurs per scan. Trip order is explicit and first-out changes only while empty.",
      edgeCaseRule:"Standard PLC logic does not replace hardwired safety hardware or a certified safety controller.",explanation:"Restoring relay feedback does not auto-restart actuators; reset returns to IDLE and a fresh edge is required.",
      relatedLessonId:ctx.lesson,linkedSkillId:"plc-state-machine-first-out-reset"};
  }
  function orderQuestion(id,ctx,canonical,prompt){
    let shuffled=canonical.slice();
    if(shuffled.length>1){const rotate=1+(ctx.index%(shuffled.length-1));for(let i=0;i<rotate;i++)shuffled.push(shuffled.shift());}
    return{format:"order-steps",prompt:prompt,code:"",orderItems:shuffled.map(function(t,i){return{id:"step-"+i,text:t};}),
      correctAnswer:canonical.map(function(t){return"step-"+shuffled.indexOf(t);}),expectedDisplay:canonical.join(" -> "),
      workedTrace:canonical.map(function(t,i){return(i+1)+". "+t;}),mentalModel:"Ordered operations depend on earlier validated state and must preserve their stated invariant.",
      edgeCaseRule:"If framework configuration can change the order, state the assumption explicitly.",explanation:canonical.join(" -> "),
      relatedLessonId:ctx.lesson,linkedSkillId:"execution-order-and-invariants"};
  }
  function specialQuestion(id,topic,r,ctx){
    if(topic==="css"){
      const selector=pick(r,[["notice","panel"],["status","card"]]);
      return mcq({topic:"css",lesson:ctx.lesson,prompt:"Both rules match. Which color wins, assuming equal origin, no !important, and no inline style?",
      code:"."+selector[1]+" p { color: teal; }\n#"+selector[0]+" { color: maroon; }\n<p id=\""+selector[0]+"\" class=\""+selector[1]+"\">Status</p>",
      options:["maroon: the ID selector has higher specificity.","teal: the earlier rule wins.","teal: a type selector outranks an ID.","The result is random."],answer:0,
      why:["An ID selector outranks class-plus-type specificity.","Source order breaks ties after specificity.","Type specificity is lower than ID specificity.","The cascade is deterministic."],
      trace:["Both rules match.","Compare specificity.","The ID rule wins."],model:"Cascade considers origin and importance, specificity, then source order among ties.",
      edge:"!important and cascade layers add more precedence rules."});
    }
    if(topic==="shell"||topic==="powershell"){
      const ps=id==="powershell",file=pick(r,["two words.txt","monthly report.csv","image backup 2.png"]);
      if(!ps&&r()<0.5)return mcq({topic:"shell",lesson:ctx.lesson,
        prompt:"The first command in a Bash pipeline fails, but the last succeeds. Which setup lets the pipeline report the upstream failure?",
        code:"set -o pipefail\nfalse | true\nstatus=$?",
        options:["Enable pipefail before the pipeline; its status is the rightmost failing command's status.","Rely on the default pipeline status; it always reports any failed stage.","Use set -e only; it always gives the exact failing pipeline stage.","Run the pipeline through eval so Bash checks every process."],answer:0,
        why:["With pipefail, a pipeline is nonzero if a stage fails (using the rightmost nonzero status).","By default Bash uses the last command's status, so true hides false.","errexit has context-sensitive exceptions and does not identify the failing stage.","eval adds reparsing and injection risk; it is not error reporting."],
        trace:["false exits nonzero.","true exits zero.","With pipefail enabled, the overall pipeline preserves the upstream failure."],
        model:"A pipeline's status is governed by pipefail; the default status comes from the last command.",
        edge:"errexit has exceptions in conditionals, pipelines, and compound commands; explicit status handling is clearer."});
      if(ps&&r()<0.5)return mcq({topic:"powershell",lesson:ctx.lesson,
        prompt:"In a PowerShell object pipeline, what does Where-Object do, and what is $_ inside its script block?",
        code:"Get-Process | Where-Object { $_.CPU -gt 1 }",
        options:["It filters pipeline objects; $_ is the current process object.","It concatenates formatted text; $_ is the whole pipeline as a string.","It launches one process per property and $_ is an exit code.","It sorts objects by CPU and $_ is the final result."],answer:0,
        why:["Where-Object evaluates the predicate for each incoming object; $_ refers to the current object.","PowerShell pipelines pass objects, not only formatted text.","The command does not launch a process per property.","Sorting is performed by Sort-Object, not Where-Object."],
        trace:["Get-Process emits process objects.","Where-Object evaluates each object's CPU property.","Matching objects continue downstream."],
        model:"PowerShell pipelines pass .NET objects between commands; filtering keeps or discards each current object.",
        edge:"A property may be missing or null; validate it when inputs are not guaranteed to have that shape."});
      return mcq({topic:topic,lesson:ctx.lesson,prompt:ps?"A native program returns exit code 7. Which result should a script inspect explicitly?":"A Bash variable contains 'two words.txt'. Which expansion passes it as one argument?",
        code:ps?"& $tool @arguments\n$LASTEXITCODE":"file='"+file+"'\nprintf '<%s>\\n' \"$file\"",
        options:ps?["$LASTEXITCODE; native status differs from PowerShell error records.","$ErrorActionPreference always turns every native failure into a terminating error.","$LASTEXITCODE counts records in $Error.","PowerShell retries failed programs automatically."]
          :["\"$file\"","$file","$file[*] unquoted","$(echo $file)"],answer:0,
        why:ps?["Inspect native process status separately.","Behavior depends on PowerShell version and preferences; check explicitly.","It stores the last native process exit code.","PowerShell does not automatically retry."]
          :["Double quotes preserve one argument.","Unquoted expansion performs splitting and globbing.","Unquoted expansion is still split.","Command substitution adds splitting risks."],
        trace:ps?["Invoke program.","It exits with code 7.","Inspect $LASTEXITCODE immediately."]:["Assign one string with a space.","Expand inside double quotes.","The command receives one argument."],
        model:ps?"PowerShell error records and native exit codes are distinct channels.":"Bash performs splitting and pathname expansion on unquoted results.",
        edge:ps?"PowerShell 7.3 changed native argument passing and error behavior; document supported versions and check exit status.":"Use arrays for argument lists; do not construct and eval a command string."});
    }
    if(topic==="laravel"){
      return orderQuestion(id,ctx,["route and configured middleware authenticate the request and resolve resources","validate fields and authorize the requested operation","service applies changes inside a database transaction","serialize the response after the outcome is known"],
        "Order the typical application-level steps for a Laravel update. Middleware and route-binding order depends on the configured stack; input validation and authorization must precede mutation.");
    }
    if(topic==="html"){
      const payload=pick(r,["<img src=x onerror=alert(1)>","<svg onload=alert(1)>","<b>unexpected markup</b>"]);
      return mcq({topic:"html",lesson:ctx.lesson,prompt:"Which sink treats untrusted "+payload+" as visible text rather than parsed markup?",
      code:"const userSuppliedText = "+JSON.stringify(payload)+";\ncontainer.textContent = userSuppliedText;",input:payload,
      options:["Assign through textContent.","Concatenate into innerHTML.","Trust it because it came from a form.","Strip angle brackets with a regex, then use innerHTML."],answer:0,
      why:["textContent creates text rather than parsing markup.","innerHTML parses markup and can create unsafe DOM.","Submitted user input remains untrusted.","Ad-hoc filters are bypassable and not context-aware sanitizers."],
      trace:["Keep input untrusted.","Use a text sink.","The browser displays characters as text."],model:"HTML parsing turns markup strings into nodes; textContent preserves text.",
      edge:"HTML text, attributes, URL, CSS, and JS contexts require different encoding."});
    }
    if(topic==="missing"){
      const isR=id==="r";
      return traced({topic:"missing",lesson:ctx.lesson,prompt:isR?"What mask does R produce for c(2, NA, 8) > 4?":"What mask does MATLAB produce for [2 NaN 8] > 4?",
        code:isR?"x <- c(2, NA, 8)\nx > 4":"x = [2 NaN 8];\nmask = x > 4;",input:[2,isR?"NA":"NaN",8],
        answer:isR?[false,"NA",true]:[false,false,true],
        trace:isR?["2 > 4 is FALSE.","NA > 4 is NA.","8 > 4 is TRUE."]:["2 > 4 is false.","NaN > 4 is false; detect with isnan(x).","8 > 4 is true."],
        model:isR?"R logical vectors include TRUE, FALSE, and NA.":"MATLAB ordered comparisons with NaN are false; detect NaN explicitly.",
        edge:"A comparison mask does not itself define a missing-data policy."});
    }
    return null;
  }
  function familyQuestion(id,topic,r,ctx){
    const band=ctx.difficulty||"Medium",hard=band==="Hard",easy=band==="Easy",family=familyFor(id);
    if(topic!==family)return null;
    if(family==="hdl"){
      const vhdl=id==="vhdl",code=vhdl?
        "process(clk)\nbegin\n  if rising_edge(clk) then\n    q <= d;\n    r <= q;\n  end if;\nend process;":
        "always @(posedge clk) begin\n    q <= d;\n    r <= q;\nend",
        oldQ=0,d=1,oldR=hard?1:0;
      if(easy)return traced({topic:topic,lesson:ctx.lesson,prompt:"Reset is asserted between clock edges. Does a synchronous-reset register change immediately or at the next active edge?",code:vhdl?
        "if rising_edge(clk) then\n  if reset = '1' then q <= '0';\n  else q <= d; end if;\nend if;":"always @(posedge clk) begin\n  if (reset) q <= 1'b0;\n  else q <= d;\nend",input:{reset:true,clockEdge:false,qBefore:1},answer:"At the next active clock edge",trace:["Reset is high, but no clock edge has occurred.","A synchronous reset is tested only when the clocked process runs.","q changes to the reset value at the next active edge."],model:"A synchronous reset is sampled inside the clocked process; it does not asynchronously alter state between clock edges.",edge:"An asynchronous reset has a sensitivity/async control path and different timing assumptions."});
      if(hard&&r()<0.5)return mcq({topic:topic,lesson:ctx.lesson,prompt:"This combinational process must drive q for every input combination. What hardware behavior does the incomplete assignment infer when enable is false?",code:vhdl?
        "process(enable, d)\nbegin\n  if enable = '1' then\n    q <= d;\n  end if;\nend process;":"always @(*) begin\n  if (enable) q = d;\nend",options:["A level-sensitive latch holds the prior q value.","A flip-flop samples q only on the next rising edge.","q is driven to zero whenever enable is false.","The synthesis tool must treat q as a don't-care in all cases."],answer:0,
        why:["No assignment in the false branch requires q to retain its previous value, which is latch behavior.","There is no clock event control.","No assignment specifies zero in that branch.","The specified hold behavior has hardware meaning; it is not automatically a don't-care."],trace:["enable true assigns q=d.","enable false executes no assignment.","The prior q value must be retained, requiring storage."],model:"Combinational logic should assign outputs on every path; an omitted assignment infers storage to preserve the previous value.",edge:"Separate combinational and clocked processes, and inspect synthesis warnings for unintended latches."});
      if(hard)return traced({topic:topic,lesson:ctx.lesson,prompt:"Reset asserts between clock edges while q=1. What happens before the next edge in this asynchronous-reset design?",code:vhdl?
        "process(clk, reset)\nbegin\n  if reset = '1' then q <= '0';\n  elsif rising_edge(clk) then q <= d;\n  end if;\nend process;":"always @(posedge clk or posedge reset) begin\n  if (reset) q <= 1'b0;\n  else q <= d;\nend",input:{qBefore:1,resetAssertsBetweenEdges:true},answer:0,
        trace:["The reset assertion is an event in the process sensitivity/control list.","The reset branch executes without waiting for a clock edge.","q is scheduled to become 0 in the reset update region."],model:"An asynchronous reset can alter state independently of the active clock edge when its reset event occurs.",edge:"Reset polarity, deassertion timing, synchronization, and device-specific constraints must follow the target hardware design rules."});
      return traced({topic:topic,lesson:ctx.lesson,prompt:"Trace two registers after one active edge. Before it, q="+oldQ+", r="+oldR+", and d="+d+". Return [q,r].",code:code,
        input:{qBefore:oldQ,rBefore:oldR,d:d},answer:[d,oldQ],trace:["Both assignments sample right-hand values from the pre-edge state.","q receives d=1.","r receives old q="+oldQ+".","After the update region, state is [q="+d+", r="+oldQ+"]."],
        model:"Nonblocking Verilog assignments and VHDL signal assignments schedule state updates; peer registers read the old state on that edge.",edge:"Mixing blocking and nonblocking assignments in a clocked Verilog process can make simulation differ from intended register behavior."});
    }
    if(family==="lowlevel"){
      if(id==="assembly"){
        if(hard)return mcq({topic:topic,lesson:ctx.lesson,prompt:"Using Intel syntax, `cmp rax, rbx` is followed by a branch for unsigned `rax < rbx`. Which condition code expresses unsigned-below?",code:"cmp rax, rbx\njl less",options:["jb below","jl below","jg above","je equal"],answer:0,
          why:["JB tests the unsigned-below condition after CMP.","JL tests signed less-than using SF and OF.","JG tests signed greater-than.","JE tests equality."],trace:["CMP sets status flags from rax-rbx.","The values are interpreted as unsigned for this contract.","Use JB/JNAE for unsigned below."],model:"The same bit pattern has different ordering under signed and unsigned interpretation; conditional branches select flags for the intended comparison.",edge:"The condition-code mnemonic depends on operand width and signedness; confirm assembler syntax and target ISA."});
        const code="; x86-64 System V AMD64 ABI, integer/pointer arguments\n; caller: call function\n; callee entry: [rsp] is return address\n; arg1 arrives in rdi, arg2 in rsi\npush rbp\nmov rbp, rsp";
        return mcq({topic:topic,lesson:ctx.lesson,prompt:hard?"Under the stated x86-64 System V ABI, which two argument registers contain the first two integer arguments at function entry?":"Which register holds the first integer/pointer argument at entry under the stated ABI?",code:code,
          options:hard?["rdi, then rsi","rsi, then rdi","stack at [rsp], then rdi","rax, then rdx"]:["rdi","rsi","rax","the return-address slot at [rsp]"],answer:0,
          why:hard?["The System V AMD64 ABI uses rdi, rsi, rdx, rcx, r8, r9 for the first six integer-class arguments.","This reverses the specified order.","The return address is at [rsp] on entry; the first arguments are register-passed.","rax is commonly used for a return value, not first argument passing."]:["System V AMD64 passes the first integer/pointer argument in rdi.","rsi carries the second integer/pointer argument.","rax is commonly used for a return value.","[rsp] holds the return address on function entry."],
          trace:["Apply the named ABI, not a generic CPU rule.","The call instruction pushes the return address.","The first integer/pointer argument is in rdi."],model:"Calling conventions define argument locations, stack alignment, saved registers, and return values.",edge:"Windows x64 uses a different register order; do not transfer the System V rule."});
      }
      if(id==="ada")return traced({topic:topic,lesson:ctx.lesson,prompt:"A subtype is declared `subtype Percent is Integer range 0 .. 100;`. What happens when `P : Percent := 101;` is elaborated?",code:"subtype Percent is Integer range 0 .. 100;\nP : Percent := 101;",input:{lower:0,upper:100,assigned:101},answer:"Rejected by a range check (Constraint_Error if checked at runtime)",trace:["The subtype constraint is 0 through 100 inclusive.","101 is outside the range.","The implementation must reject the out-of-range value; it may diagnose a static violation during compilation or raise Constraint_Error at runtime."],model:"Ada subtype constraints carry static or runtime range checks at assignment and conversion boundaries.",edge:"Do not assume every statically obvious constraint violation is deferred until runtime; compilers may reject or warn about it during compilation."});
      if(id==="zig"){
        const code="fn makeBytes(allocator: std.mem.Allocator) ![]u8 {\n    const bytes = try allocator.alloc(u8, 4);\n    defer allocator.free(bytes);\n    bytes[0] = 7;\n    return bytes;\n}";
        return mcq({topic:topic,lesson:ctx.lesson,prompt:hard?"In this Zig 0.13-style function, which lifetime error occurs when the returned slice is used?":"What does `defer` do when the function returns?",code:code,
          options:hard?["The returned slice refers to storage freed before the caller uses it.","The allocator is automatically promoted so the caller owns the bytes.","defer runs only if allocation returns an error.","The slice copies all bytes on return."]:["It runs allocator.free(bytes) on function exit, including return.","It runs only at program shutdown.","It transfers ownership to the caller automatically.","It is equivalent to a background task."],answer:0,
          why:hard?["The defer executes before the function returns, so the returned slice is dangling.","Returning a slice does not extend allocator-owned storage lifetime.","The defer is registered after successful allocation and runs at scope exit.","Slices are views; returning one does not imply a deep copy."]:["Zig defer is scope-exit cleanup and runs in last-in-first-out order.","It is lexical cleanup, not a process-exit hook.","Ownership transfer must be explicit; defer still frees this allocation.","defer executes synchronously at scope exit."],trace:["Allocation succeeds and bytes points to allocator-managed storage.","defer registers a free for scope exit.","The return is evaluated.","The deferred free runs before control returns to the caller."],model:"Allocator-managed memory remains valid only while its owner keeps the allocation alive; defer handles deterministic cleanup.",edge:"Return an owned allocation only when cleanup ownership is transferred or deferred at the caller's scope."});
      }
      const nim=id==="nim",code=nim?"proc run() =\n  defer: echo \"cleanup\"\n  echo \"work\"":"const allocator = std.heap.page_allocator;\nconst first = acquire();\ndefer release(first);\nconst second = acquire();\ndefer release(second);";
      if(nim)return traced({topic:topic,lesson:ctx.lesson,prompt:"What order does Nim print when `run()` returns normally?",code:code,answer:["work","cleanup"],trace:["The first body statement prints work.","Leaving the procedure runs the deferred cleanup."],model:"Nim's defer statement executes on scope exit.",edge:"Defers also run when control leaves through exceptions or early returns according to scope exit."});
      return traced({topic:topic,lesson:ctx.lesson,prompt:"In this Zig cleanup sequence, which resource is released first when the scope exits?",code:code,answer:"second",trace:["Register release(first).","Acquire second and register release(second).","Deferred actions run last-in, first-out.","release(second) runs before release(first)."],model:"Defer stacks cleanup actions in lexical execution order and runs them in reverse order at scope exit.",edge:"Cleanup order matters when one resource depends on another; release dependents before their dependencies."});
    }
    if(family==="functional"){
      if(id==="erlang"||id==="elixir"){
        const code=id==="erlang"?"loop(State) ->\n  receive\n    {set, Value} -> loop(Value)\n  end.":"def loop(state) do\n  receive do\n    {:set, value} -> loop(value)\n  end\nend";
        return traced({topic:topic,lesson:ctx.lesson,prompt:"One sender sends `set(1)` then `set(2)` to the same process. In the mailbox order guaranteed for that sender, what state is produced by processing both messages?",code:code,
          input:{messages:[["set",1],["set",2]],initialState:0},answer:2,trace:["Messages from one sender to one receiver preserve send order.","Process set(1): state becomes 1.","Then process set(2): state becomes 2."],model:"Actor mailboxes serialize message handling for each process; Erlang guarantees ordering for messages from the same sender to the same recipient, not a global order across senders.",edge:"Messages from multiple senders have no single guaranteed cross-sender order; encode sequence numbers when order matters."});
      }
      if(id==="clojure")return traced({topic:topic,lesson:ctx.lesson,prompt:hard?"After `(assoc original :count 2)`, what are the old and new values?":"Does `assoc` mutate the original persistent map?",code:"(def original {:count 1})\n(def updated (assoc original :count 2))\n[(:count original) (:count updated)]",input:{original:{count:1}},answer:hard?[1,2]:false,
        trace:["original is an immutable persistent map.","assoc returns a new map that shares unchanged structure where possible.","original still maps :count to 1; updated maps it to 2."],model:"Persistent data structures preserve prior values while structurally sharing unchanged nodes; updates return a new value.",edge:"A persistent collection can contain mutable objects; immutability of the outer collection does not deep-freeze its contents."});
      if(hard&&["haskell","ocaml","fsharp"].includes(id)){
        const code=id==="haskell"?"data Reply = Success Int | Failure String\nrender reply = case reply of\n  Success n -> show n":id==="ocaml"?"type reply = Success of int | Failure of string\nlet render r = match r with\n| Success n -> string_of_int n":"type Reply = Success of int | Failure of string\nlet render value =\n    match value with\n    | Success n -> string n";
        return mcq({topic:topic,lesson:ctx.lesson,prompt:"The sum type has Success and Failure constructors, but only Success is matched. Which constructor remains uncovered?",code:code,options:["Failure of a message.","Success with any integer.","No constructor; the match is exhaustive.","The type declaration itself is not a sum type."],answer:0,
          why:["Failure is a declared constructor with no match branch.","Success n covers every Success value.","A match must account for every constructor or use a deliberate fallback.","The declaration defines two alternatives."],trace:["Read the constructors in Reply.","Compare them with the match branches.","Success is covered; Failure is absent."],model:"Algebraic data types enumerate a closed set of constructors; exhaustive matching makes each case explicit.",edge:"A wildcard can make a match syntactically exhaustive while hiding future constructor cases from the compiler or reviewer."});
      }
      if(id==="haskell")return mcq({topic:topic,lesson:ctx.lesson,prompt:"In an ordered pattern match, why must a specific constructor clause appear before a catch-all clause?",code:"describe x = case x of\n  Just 0 -> \"zero\"\n  Just n -> show n\n  Nothing -> \"missing\"",options:["The catch-all would match first and make later alternatives unreachable.","Pattern matching always sorts clauses by constructor specificity.","The first branch is used only for type checking.","A wildcard clause is evaluated after all specific clauses regardless of source order."],answer:0,
        why:["Pattern clauses are tested in source order; a broad pattern can shadow later cases.","Source order is semantically significant.","The expression selects a runtime branch.","A wildcard has no automatic last-place priority."],trace:["Test clauses in order.","Just 0 matches the first clause.","Just n handles other Just values.","Nothing handles the remaining constructor."],model:"Ordered pattern matching selects the first matching alternative; exhaustiveness checks cover constructors, while order controls shadowing.",edge:"A wildcard before specific cases may be exhaustive but still hide intended cases."});
      if(id==="ocaml"||id==="fsharp")return mcq({topic:topic,lesson:ctx.lesson,prompt:"Which ordering preserves a special case before a general fallback?",code:id==="ocaml"?"match value with\n| Some 0 -> \"zero\"\n| Some n -> string_of_int n\n| None -> \"missing\"":"match value with\n| Some 0 -> \"zero\"\n| Some n -> string n\n| None -> \"missing\"",options:["Place the exact `Some 0` pattern before the broader `Some n` pattern.","Place `Some n` first because the compiler reorders cases.","Place `None` first because it catches all values.","Remove all patterns and rely on an implicit default."],answer:0,why:["Clauses are tested in source order and the broader pattern would shadow zero.","The compiler does not reorder runtime pattern semantics.","None matches only the empty option case.","An explicit match needs exhaustive handling or a documented fallback."],trace:["The value is tested against the first clause.","An exact special case is more specific.","The broader case handles remaining Some values."],model:"Pattern matching is an ordered decision tree; exhaustive coverage and specificity both matter.",edge:"A wildcard can silence exhaustiveness warnings while accidentally swallowing future variants."});
      return traced({topic:topic,lesson:ctx.lesson,prompt:"A persistent list is extended with one element. What is the old list after the update?",code:"old = [1, 2]\nnew = 0 :: old",input:{old:[1,2]},answer:[1,2],trace:["Lists are immutable persistent values.","The cons operation builds a new head linked to the old tail.","The old binding still denotes [1,2]."],model:"Persistent functional collections reuse existing structure without mutating prior bindings.",edge:"Structural sharing is safe only if the shared values are themselves treated immutably."});
    }
    if(family==="enterprise"){
      if(id==="solidity")return traced({topic:topic,lesson:ctx.lesson,prompt:hard?"Which line permits re-entry before the balance is cleared? Identify it by the operation shown, then state the mitigation.":"What order should a withdrawal follow to reduce reentrancy risk?",code:"function withdraw() external {\n    uint256 amount = balances[msg.sender];\n    (bool ok,) = msg.sender.call{value: amount}(\"\");\n    require(ok);\n    balances[msg.sender] = 0;\n}",input:{balance:5,attackerCanReenter:true},answer:hard?"external call before clearing balance":"checks, effects, interactions",
        trace:["The current balance is read.","Control leaves the contract during call; a recipient can re-enter before the stored balance changes.","The balance is cleared only after the interaction.","Apply checks, update state, then interact; use a reentrancy guard as additional defense."],model:"Checks-effects-interactions records state changes before external control transfer; external calls are trust boundaries.",edge:"A guard is defense in depth, not a replacement for correct state ordering; review cross-function reentrancy and token callbacks too."});
      if(id==="graphql"&&hard)return traced({topic:topic,lesson:ctx.lesson,prompt:"The API policy caps selected-field depth at four fields from the root field. This recursive query has depth six. What should validation do before resolver execution?",code:"query { node { children { node { children { node { id } } } } } }",input:{maxSelectedFieldDepth:4,querySelectedFieldDepth:6},answer:"Reject the query before resolver execution",trace:["Count selected fields from the root field using the stated policy.","The query depth is 6 while the configured maximum is 4.","Reject before invoking resolvers to bound work."],model:"GraphQL schema validity does not bound resource use; servers can enforce depth and complexity limits before executing resolvers.",edge:"Depth counting conventions differ among tools; define the policy precisely and also limit list sizes, aliases, and resolver cost."});
      if(id==="graphql")return mcq({topic:topic,lesson:ctx.lesson,prompt:"Why can a nested field on a list create an N+1 query pattern?",code:"query {\n  books {\n    id\n    author { id name }\n  }\n}",options:["One books query plus up to one author query per book unless the resolver batches or joins.","One query total because GraphQL automatically joins every resolver.","Exactly 100 author queries even when books is empty.","A schema field selection prevents database access by resolvers."],answer:0,
        why:["GraphQL resolver execution is separate from storage strategy; batching/DataLoader or a join can avoid N+1.","GraphQL does not automatically build SQL joins.","The count depends on returned books and resolver behavior.","Resolvers commonly perform data access; field selection determines requested fields."],trace:["Resolve the books list.","For each book, resolve author.","Without batching, each resolver may issue its own query."],model:"GraphQL defines a field execution tree, not database query planning; resolver design controls data-access multiplicity.",edge:"Apply batching, pagination, depth/complexity limits, and authorization at resolver boundaries."});
      if(id==="gdscript")return mcq({topic:topic,lesson:ctx.lesson,prompt:"Which callback should own deterministic physics movement in Godot 4?",code:"func _process(delta):\n    velocity += gravity * delta\n    move_and_slide()",options:["Move physics updates to _physics_process(delta), using its fixed-step delta.","Keep movement in _process because it always runs at the physics tick rate.","Call move_and_slide from _ready only.","Remove delta; frame duration never affects simulation."],answer:0,
        why:["_physics_process runs on the fixed physics timestep, which is appropriate for physics state updates.","_process follows rendered frames and can vary with frame rate.","_ready is an initialization callback, not a repeated physics step.","Delta is part of time-based integration."],trace:["Rendered frames may have variable spacing.","Physics ticks use a fixed timestep.","Run physics body movement in _physics_process."],model:"Godot separates variable-rate presentation callbacks from fixed-step physics callbacks.",edge:"Visual interpolation may still be needed between physics ticks; avoid applying the same movement in both callbacks."});
      if(id==="julia")return mcq({topic:topic,lesson:ctx.lesson,prompt:"Julia chooses which method for `f(x)` primarily by what?",code:"f(x::Integer) = :integer\nf(x::Real) = :real\nf(2)",options:["The most specific applicable method based on the runtime argument types.","The first method written, regardless of argument type.","The method whose name is lexicographically first.","A static return type declared at the call site."],answer:0,why:["Multiple dispatch selects the most specific applicable method for argument types.","Definition order is not the primary dispatch rule.","Names do not determine method selection.","Julia dispatch uses runtime types; return type is not required at the call site."],trace:["2 has an integer type.","Both Integer and Real methods apply.","Integer is more specific, so the first method returns :integer."],model:"Julia's multiple dispatch selects methods from the types of all positional arguments; type stability is a separate performance property.",edge:"Ambiguous intersections can raise method ambiguity; add a more specific method when required."});
      if(id==="cobol"){
        if(ctx.difficulty!=="Easy")return traced({topic:topic,lesson:ctx.lesson,prompt:hard?"RATE is PIC 9V99. Compare COMPUTE with and without ROUNDED for 1.25 / 2. What stored numeric values result?":"RATE is PIC 9V99 and COMPUTE uses ROUNDED. What value is stored for 1.25 / 2?",
          code:hard?"01 ROUNDED-RATE PIC 9V99.\n01 TRUNCATED-RATE PIC 9V99.\nPROCEDURE DIVISION.\nCOMPUTE ROUNDED-RATE ROUNDED = 1.25 / 2\nCOMPUTE TRUNCATED-RATE = 1.25 / 2":"01 RATE PIC 9V99.\nPROCEDURE DIVISION.\nCOMPUTE RATE ROUNDED = 1.25 / 2",input:{calculation:"1.25 / 2",receivingScale:2},answer:hard?{rounded:"0.63",withoutRounded:"0.62"}:"0.63",
          trace:["The arithmetic result is 0.625.","RATE has two fractional digits because V is implied between the 9 positions.","ROUNDED increments the last retained digit when the first discarded digit is 5 or greater: 0.63.","Without ROUNDED, the excess fractional digit is truncated for this positive value: 0.62."],
          model:"COBOL arithmetic stores into the receiving item's declared picture; ROUNDED changes how excess low-order digits are handled.",edge:"Negative tie behavior and vendor/compiler options can require dialect-specific confirmation; do not infer the sign rule from this positive example."});
        return traced({topic:topic,lesson:ctx.lesson,prompt:"A COBOL field is `PIC 9V99`. What does the V represent in storage?",code:"01 RATE PIC 9V99 VALUE 1.25.\n01 WHOLE PIC 9 VALUE 3.",input:{rate:"1.25"},answer:"An implied decimal point; the field has two fractional digits without storing a printed dot.",trace:["PIC 9V99 reserves one integer digit and two fractional digits.","V marks an implied decimal position.","The representation is fixed decimal, with display/editing rules defined separately."],model:"COBOL picture clauses define decimal scale and representation; V is an implied decimal point rather than a stored character.",edge:"Rounding and truncation depend on the receiving field and arithmetic options such as ROUNDED; check the declaration and compiler dialect."});
      }
      if(id==="fortran")return mcq({topic:topic,lesson:ctx.lesson,prompt:"Fortran arrays default to what lower bound when no explicit bound is declared?",code:"integer :: values(4)\nvalues(1) = 7",options:["1, unless an explicit lower bound is declared.","0 in every procedure.","The length of the array.","A lower bound is inferred from the first assignment."],answer:0,why:["Fortran's default lower bound for an array dimension is 1.","Zero-based indexing is not the default; explicit bounds can include zero.","The extent gives element count, not lower bound.","Bounds are declared, not inferred from assignment."],trace:["The dimension has extent 4.","With no lower bound, the lower bound defaults to 1.","Valid indices are 1 through 4."],model:"Fortran array bounds are part of the descriptor and can be explicitly chosen; the default lower bound is one.",edge:"Assumed-shape arrays can receive actual argument bounds; inspect LBOUND/UBOUND rather than assuming a particular index."});
      if(id==="vbnet")return mcq({topic:topic,lesson:ctx.lesson,prompt:"In VB.NET, what does `7 \ 2` produce for integer operands?",code:"Dim quotient As Integer = 7 \\ 2",options:["3, using integer division.","3.5, using floating-point division.","A compile error because backslash begins a comment.","2, because division rounds to the nearest integer."],answer:0,why:["The backslash operator performs integer division.","The slash operator `/` performs floating-point division.","Backslash is an operator in VB.NET.","Integer division truncates the quotient rather than rounding to nearest."],trace:["Both operands are integers.","The `\\` operator performs integer division.","The result is 3."],model:"VB.NET distinguishes `/` floating-point division from `\\` integer division.",edge:"Use Option Strict and explicit conversions when mixing numeric types."});
      if(id==="groovy")return mcq({topic:topic,lesson:ctx.lesson,prompt:"What does Groovy's safe-navigation operator return when the receiver is null?",code:"def result = customer?.address?.city",options:["null without dereferencing the absent receiver.","An empty string in every case.","A NullPointerException immediately.","The default city from the class declaration."],answer:0,why:["Safe navigation short-circuits the property access and yields null.","It does not coerce null to an empty string.","The operator exists to avoid that dereference failure.","No default object is created by safe navigation."],trace:["customer is null.","The first `?.` returns null without reading address.","The next safe navigation also yields null."],model:"Groovy's safe-navigation operator propagates null through a chain instead of throwing on a null receiver.",edge:"Null-safe access does not validate required domain data; handle missing values explicitly."});
      if(id==="nix")return mcq({topic:topic,lesson:ctx.lesson,prompt:"Which statement best describes Nix expression evaluation?",code:"let unused = builtins.abort \"not evaluated\"; in 42",options:["Nix is lazy, so the unused binding need not be evaluated.","Every let binding is eagerly evaluated before the `in` expression.","The parser removes all bindings before evaluation.","`abort` runs at parse time even when its value is unused."],answer:0,why:["Nix evaluates expressions on demand; an unused binding can remain unevaluated.","Bindings are not generally evaluated eagerly.","The binding remains part of the expression but may be unused.","abort is an evaluation operation, not a parse-time command."],trace:["Bind unused to the abort expression without forcing it.","The body evaluates to 42.","No demand reads unused, so abort is not forced."],model:"Nix uses lazy evaluation: expressions are evaluated when their values are demanded.",edge:"Laziness can defer errors and work; force values deliberately when validation must happen early."});
      if(id==="crystal")return mcq({topic:topic,lesson:ctx.lesson,prompt:"What is required before returning nil from a Crystal method whose inferred return type is `String`?",code:"def name_for(found : Bool)\n  found ? \"Ada\" : nil\nend",options:["The method's return type must allow Nil, or the branch must return a String.","Nothing; Crystal treats every String as implicitly nilable.","Add a runtime cast that changes nil into a String automatically.","Crystal ignores return types after compilation."],answer:0,why:["Crystal's static type system infers a union with Nil; callers must handle it or the method must avoid nil.","String and String? are distinct types.","A cast does not manufacture a meaningful String value.","Crystal checks types at compile time."],trace:["The true branch yields String.","The false branch yields Nil.","The expression type is String | Nil."],model:"Crystal infers static types and represents nullable values as unions such as String | Nil.",edge:"Use explicit nil handling or a non-null result type when the domain requires a value."});
      return null;
    }
    return null;
  }
  function topicsFor(id){
    if(id==="sql")return["sqlJoin","sqlGroup","sqlHaving","sqlWindow","sqlJoin","loops","complexity"];
    if(id==="plc")return["plcSeal","plcDouble","plcTimer","plcAnalog","plcState"];
    if(id==="html")return["html"];
    if(id==="css")return["css"];
    if(id==="bash")return["shell","loops","prefix","alias","complexity","division"];
    if(id==="powershell")return["powershell","loops","prefix","alias","complexity","division"];
    if(id==="laravel")return["laravel","loops","prefix","alias","complexity","division"];
    if(id==="r"||id==="matlab")return["missing","loops","prefix","alias","complexity","division"];
    if(familyFor(id)!=="core")return[familyFor(id)];
    return["loops","prefix","brackets","logic","alias","complexity","division"];
  }
  function contextFor(session,id,topic,index){
    const rows=lessons(id),words=(NAMES[topic]||topic).toLowerCase().split(/[^a-z0-9]+/).filter(function(x){return x.length>4;});
    const matched=rows.filter(function(l){const s=(l.title||"").toLowerCase()+" "+String(l.narrative||"").toLowerCase();return words.some(function(w){return s.includes(w);});});
    const ls=matched.length?matched:rows;
    return{lesson:ls.length?ls[Math.abs(index)%ls.length].id:null,difficulty:session.nextDifficulty,index:index};
  }
  function harvestedQ(id,r,ctx){
    const candidates=practice().filter(function(q){return(q.course===id||q.courseId===id)&&Array.isArray(q.choices)&&q.choices.length>1;});
    if(candidates.length){
      const q=pick(r,candidates);let ix=Number(q.answer);
      if(!Number.isInteger(ix)&&typeof q.answer==="string")ix=q.choices.findIndex(function(x){return clean(x)===clean(q.answer);});
      if(ix<0||ix>=q.choices.length)ix=0;
      const row=lessonLink(id,q.lessonQuery);
      const sourceOptions=q.choices.map(function(text,i){return{text:text,why:q.whyWrong&&q.whyWrong[i]};}).filter(function(_,i){return i!==ix;}),
        choiceSet=qualityOptions(id,q.choices[ix],sourceOptions,[],r);
      return mcq({topic:"harvested",lesson:row&&row.id||ctx.lesson,prompt:q.prompt||q.title||"Reason about this example.",
        code:q.code||"",options:choiceSet.options,answer:choiceSet.answer,why:choiceSet.why,
        trace:[q.hints&&q.hints[0]||"Read the code from top to bottom.",q.explanation||"Check the final state against the choices."],
        model:q.explanation||"Apply the named language rule and trace state.",edge:"Test a boundary value that changes the condition.",
        explanation:q.explanation||"",skill:q.id||"socratic-practice"});
    }
    const terms=glossary().filter(function(t){return((t.languages||[]).includes(id)||(t.lessonLinks||[]).some(function(l){return l.courseId===id;}))&&t.distinction;});
    if(terms.length){
      const t=pick(r,terms),link=(t.lessonLinks||[]).find(function(l){return l.courseId===id;});
      const choiceSet=qualityOptions(id,t.distinction,terms.filter(function(x){return x.term!==t.term;}).map(function(x){return x.term+": "+(x.def||x.distinction);}),[],r);
      return mcq({topic:"harvested",lesson:link&&link.lessonId||ctx.lesson,prompt:"In "+courseName(id)+", distinguish "+t.term+" from the nearby concept in its glossary distinction.",
        options:choiceSet.options,answer:choiceSet.answer,why:choiceSet.why,
        trace:[t.term+": "+(t.def||""),"Difference: "+t.distinction],model:t.def||"Use the distinction to predict behavior.",
        edge:"Confirm exact runtime and version behavior.",skill:t.term});
    }
    const workflow="Reduce to an MRE, state expected and actual behavior, test one hypothesis, then add a regression test.",
      fallbackSet=qualityOptions(id,workflow,[],[],r);
    return mcq({topic:"harvested",lesson:ctx.lesson,prompt:"Which workflow best supports independent debugging?",
      options:fallbackSet.options,answer:fallbackSet.answer,why:fallbackSet.why,
      trace:["Reproduce the failure.","Minimize while preserving it.","Test one hypothesis.","Add a regression test."],edge:"Keep external input untrusted until runtime validation succeeds."});
  }
  function retentionQ(id,r,ctx){
    const records=retention().lessonsById||{};
    const rows=Object.keys(records).map(function(k){return records[k];}).filter(function(x){
      return x.trackId===id&&x.kind==="instructional"&&x.practice&&x.practice.prompt;
    });
    if(!rows.length)return harvestedQ(id,r,ctx);
    const row=pick(r,rows),p=row.practice||{},goal=row.learningGoal||"Use the lesson concept to solve a small task.";
    const choiceSet=qualityOptions(id,p.prompt,[],[],r);
    return mcq({topic:"harvested",lesson:lessonLink(id,row.lessonId)&&row.lessonId||ctx.lesson,
      prompt:"Recall "+row.title+": which action best matches the lesson's own practice task?",
      options:choiceSet.options,answer:choiceSet.answer,
      why:choiceSet.why.map(function(x,i){return choiceSet.options[i]===p.prompt?(p.check||p.hint||goal):x;}),
      trace:[row.recallBefore&&row.recallBefore.prompt||"Recall the lesson before reading the explanation.",
        "Practice: "+p.prompt,"Acceptance guidance: "+(p.check||"Complete the lesson's stated checks.")],
      model:goal,edge:"Follow the task's acceptance check and include an edge case, not only the example case.",
      explanation:p.check||goal,skill:row.lessonId||"lesson-retention"});
  }
  function distinctionQ(id,r,ctx){
    const terms=glossary().filter(function(t){
      return ((t.languages||[]).includes(id)||(t.lessonLinks||[]).some(function(l){return l.courseId===id;}))&&t.distinction;
    });
    if(!terms.length)return harvestedQ(id,r,ctx);
    const term=pick(r,terms),link=(term.lessonLinks||[]).find(function(l){return l.courseId===id;}),
      lesson=link&&lessonLink(id,link.lessonId);
    const related=terms.filter(function(x){return x.term!==term.term;}).map(function(x){return x.term+": "+(x.def||x.distinction);}),
      choiceSet=qualityOptions(id,term.distinction,related,[],r);
    return mcq({topic:"harvested",lesson:lesson&&lesson.id||ctx.lesson,
      prompt:"Distinction & Trade-Off: in "+courseName(id)+", which statement best distinguishes "+term.term+" from the related idea?",
      options:choiceSet.options,answer:choiceSet.answer,
      why:choiceSet.why.map(function(x,i){return choiceSet.options[i]===term.distinction?(term.def||term.distinction):x;}),
      trace:[term.term+": "+(term.def||""),"Distinction: "+term.distinction],
      model:term.def||"Use the distinction to predict runtime or caller-visible behavior.",
      edge:"Verify the exact version and context before transferring a rule.",
      explanation:term.distinction,skill:term.term});
  }
  function binaryBugTemplate(id,band){
    const code={
      javascript:["function lowerBound(values, target) {","  let low = 0, high = values.length;","  while (low < high) {","    const mid = Math.floor((low + high) / 2);","    if (values[mid] < target) low = mid + 1;","    else high = mid - 1;","  }","  return low;","}"],
      typescript:["function lowerBound(values: number[], target: number): number {","  let low = 0, high = values.length;","  while (low < high) {","    const mid = Math.floor((low + high) / 2);","    if (values[mid] < target) low = mid + 1;","    else high = mid - 1;","  }","  return low;","}"],
      python:["def lower_bound(values, target):","    low, high = 0, len(values)","    while low < high:","        mid = (low + high) // 2","        if values[mid] < target:","            low = mid + 1","        else:","            high = mid - 1","    return low"],
      rust:["fn lower_bound(values: &[i32], target: i32) -> usize {","    let (mut low, mut high) = (0_i32, values.len() as i32);","    while low < high {","        let mid = low + (high - low) / 2;","        if values[mid as usize] < target { low = mid + 1; }","        else { high = mid - 1; }","    }","    low as usize","}"],
      go:["func lowerBound(values []int, target int) int {","    low, high := 0, len(values)","    for low < high {","        mid := low + (high-low)/2","        if values[mid] < target { low = mid + 1 } else { high = mid - 1 }","    }","    return low","}"],
      java:["static int lowerBound(int[] values, int target) {","    int low = 0, high = values.length;","    while (low < high) {","        int mid = low + (high - low) / 2;","        if (values[mid] < target) low = mid + 1;","        else high = mid - 1;","    }","    return low;","}"],
      php:["<?php","function lowerBound(array $values, int $target): int {","    $low = 0; $high = count($values);","    while ($low < $high) {","        $mid = intdiv($low + $high, 2);","        if ($values[$mid] < $target) $low = $mid + 1;","        else $high = $mid - 1;","    }","    return $low;","}"],
      cpp:["int lowerBound(const std::vector<int>& values, int target) {","    int low = 0, high = static_cast<int>(values.size());","    while (low < high) {","        int mid = low + (high - low) / 2;","        if (values[mid] < target) low = mid + 1;","        else high = mid - 1;","    }","    return low;","}"],
      csharp:["static int LowerBound(int[] values, int target) {","    int low = 0, high = values.Length;","    while (low < high) {","        int mid = low + (high - low) / 2;","        if (values[mid] < target) low = mid + 1;","        else high = mid - 1;","    }","    return low;","}"],
      ruby:["def lower_bound(values, target)","  low = 0; high = values.length","  while low < high","    mid = (low + high) / 2","    if values[mid] < target then low = mid + 1 else high = mid - 1 end","  end","  low","end"],
      c:["int lower_bound(const int *values, int length, int target) {","    int low = 0, high = length;","    while (low < high) {","        int mid = low + (high - low) / 2;","        if (values[mid] < target) low = mid + 1;","        else high = mid - 1;","    }","    return low;","}"]
    };
    const lines=code[id];if(!lines)return null;
    const input=band==="Easy"?{values:[1,3],target:3}:band==="Hard"?{values:[0,2,4,6,8],target:4}:{values:[1,3,5],target:3};
    let low=0,high=input.values.length;
    while(low<high){const mid=Math.floor((low+high)/2);if(input.values[mid]<input.target)low=mid+1;else high=mid-1;}
    const expected=input.values.findIndex(function(v){return v>=input.target;})<0?input.values.length:input.values.findIndex(function(v){return v>=input.target;});
    return{title:"lower-bound binary search",lines:lines,bugLine:id==="python"?8:id==="ruby"?5:id==="php"?7:id==="javascript"||id==="typescript"||id==="java"||id==="cpp"||id==="csharp"||id==="c"||id==="rust"?6:id==="go"?5:6,
      input:input,prompt:"The contract is to return the first index whose value is at least target, or values.length if none exists.",
      why:"The search interval uses an exclusive high bound. On equality, high must become mid, not mid - 1; subtracting one discards a possible first match. For "+show(input.values)+" and target "+input.target+", the displayed update returns "+low+" but the contract requires "+expected+"."};
  }
  function bugTemplateFor(id,ctx){
    if(["javascript","typescript","python","rust","go","java","php","cpp","csharp","c"].includes(id))return binaryBugTemplate(id,ctx&&ctx.difficulty);
    const map={
      sql:{title:"SQL NULL predicate",lines:["SELECT id","FROM orders","WHERE paid_at = NULL;"],bugLine:3,input:{paid_at:null},prompt:"The contract is to return rows whose paid_at value is missing.",why:"Equality with NULL evaluates UNKNOWN rather than TRUE; use `IS NULL` so the predicate matches missing values."},
      plc:{title:"PLC double-coil overwrite",lines:["Motor_Run := Stop_NC AND (Start_PB OR Motor_Run);","IF NOT Auto_Mode THEN","    Motor_Run := FALSE;","END_IF;"],bugLine:3,input:{Start_PB:true,Stop_NC:true,Motor_Run_previous:false,Auto_Mode:false},prompt:"With a healthy NC stop and a start press, the manual seal-in should remain on even when Auto_Mode is false.",why:"Line 3 writes FALSE to the same output after line 1 computes the seal-in result. The later assignment overwrites the earlier value in this scan; keep one authoritative output assignment."},
      laravel:{title:"Laravel authorization and mass assignment",lines:["<?php","$data = $request->all();","$user->update($data);","$this->authorize('update', $user);","return response()->noContent();"],bugLine:3,input:{requestFields:["name","role"],callerMayEdit:false},prompt:"Only authorized, validated fields may mutate the model.",why:"Line 3 mutates the model before authorization. A `$fillable` guard may limit fields, but it does not authorize the operation; validate and authorize first, then pass only approved fields."},
      bash:{title:"Bash argument splitting",lines:["file='two words.txt'","printf 'Opening %s\\n' \"$file\"","cat $file","status=$?"],bugLine:3,input:{file:"two words.txt"},prompt:"The file path must reach cat as exactly one argument.",why:"Line 3 expands an unquoted variable, so Bash performs word splitting and pathname expansion. Quote it as `cat \"$file\"`."},
      powershell:{title:"PowerShell native exit status",lines:["$tool = 'worker.exe'","& $tool @arguments","if ($? -eq 7) { 'success' }","$result = 'done'"],bugLine:3,input:{nativeExitCode:7},prompt:"The script must distinguish the native program's numeric exit code from PowerShell's success flag.",why:"Line 3 compares `$?`, a Boolean success indicator, with numeric exit code 7. Inspect `$LASTEXITCODE` for the native process code."},
      html:{title:"HTML injection sink",lines:["const userText = input.value;","const preview = document.createElement('div');","preview.innerHTML = userText;","container.append(preview);"],bugLine:3,input:{userText:"<img src=x onerror=alert(1)>"},prompt:"Untrusted user text must display as text, not execute markup or event handlers.",why:"Line 3 parses untrusted text as HTML. Use `textContent` for a plain-text display; choose context-appropriate encoding for other sinks."},
      css:{title:"CSS cascade contract",lines:["/* Contract: notice component text is teal. */",".notice { color: teal; }","#notice { color: maroon; }"],bugLine:3,input:{element:"<p id='notice' class='notice'>Status</p>"},prompt:"The component rule should control notice text under normal author styles.",why:"Line 3 introduces an ID selector whose specificity outranks the class selector, so the rendered text becomes maroon. Keep the component rule's specificity consistent with the design contract."},
      verilog:{title:"Clocked pipeline assignment",lines:["always @(posedge clk) begin","    q = d;","    r <= q;","end"],bugLine:2,input:{qBefore:0,d:1},prompt:"Both registers must sample pre-edge values; r should receive the old q.",why:"Line 2 uses a blocking assignment, changing q immediately before line 3 reads it. The second register therefore samples the new d rather than old q. Use nonblocking `q <= d` in the clocked process."},
      vhdl:{title:"Clocked pipeline data source",lines:["process(clk)","begin","  if rising_edge(clk) then","    q <= d;","    r <= d;","  end if;","end process;"],bugLine:5,input:{qBefore:0,d:1},prompt:"The second register is a pipeline stage and must receive the prior q value, not the current input d.",why:"Line 5 assigns d directly to r, bypassing q and removing the intended one-cycle stage. Assign `r <= q`; VHDL signal updates take effect after process evaluation."},
      zig:{title:"Zig allocator lifetime",lines:["fn makeBytes(allocator: std.mem.Allocator) ![]u8 {","    const bytes = try allocator.alloc(u8, 4);","    defer allocator.free(bytes);","    return bytes;","}"],bugLine:3,input:{callerUsesReturnedSlice:true},prompt:"The returned slice must remain valid while the caller uses it.",why:"Line 3 schedules the allocation to be freed when this function exits, immediately before the caller receives the slice. Transfer ownership or defer cleanup in the caller's scope."},
      assembly:{title:"System V callee-saved register",lines:["; x86-64 System V: rbx is callee-saved","mov rbx, rdi","ret"],bugLine:2,input:{rbxBefore:"caller value",rdi:"new value"},prompt:"The callee must preserve every callee-saved register it modifies.",why:"Line 2 overwrites rbx without saving and restoring its incoming value, violating the stated System V AMD64 calling convention."},
      ada:{title:"Ada subtype range check",lines:["subtype Percent is Integer range 0 .. 100;","P : Percent := 101;"],bugLine:2,input:{allowed:[0,100],assigned:101},prompt:"P must always satisfy the Percent subtype constraint.",why:"Line 2 initializes the constrained subtype with 101, outside 0..100; the required range check raises Constraint_Error."},
      nim:{title:"Nim scope cleanup",lines:["proc readFile(path: string): string =","  let file = open(path)","  defer: close(file)","  close(file)","  return readAll(file)"],bugLine:4,input:{fileOpen:true},prompt:"The file must remain open until its contents have been read.",why:"Line 4 closes the handle before line 5 reads from it. Remove the early close and let the deferred cleanup run at scope exit."},
      clojure:{title:"Clojure ordered predicates",lines:["(defn classify [x]","  (cond","    (number? x) :number","    (= x 0) :zero","    :else :other))"],bugLine:3,input:{x:0,expected:"zero"},prompt:"Zero must be classified by the dedicated branch.",why:"Line 3 matches every number, including zero, so the later zero-specific branch is unreachable. Put the exact predicate first."},
      erlang:{title:"Erlang clause ordering",lines:["classify(_) -> any;","classify(0) -> zero;","classify(N) when is_integer(N) -> integer."],bugLine:1,input:{value:0,expected:"zero"},prompt:"The zero clause must classify zero before a general fallback matches it.",why:"Line 1 matches every value and shadows the later clauses. Put specific patterns before the catch-all."},
      ocaml:{title:"OCaml match clause ordering",lines:["let classify x = match x with","| _ -> `Any","| Some 0 -> `Zero","| Some n -> `Other n"],bugLine:2,input:{value:"Some 0",expected:"Zero"},prompt:"The Some 0 constructor case must remain reachable.",why:"Line 2 is a catch-all that matches every value before the Some 0 case; the specific branch is unreachable."},
      haskell:{title:"Haskell pattern ordering",lines:["classify x = case x of","  _ -> \"any\"","  Just 0 -> \"zero\"","  Just n -> show n"],bugLine:2,input:{value:"Just 0",expected:"zero"},prompt:"The Just 0 case must be selected for that constructor and value.",why:"Line 2 matches every value, so later constructor-specific alternatives cannot run. Put specific patterns before the wildcard."},
      elixir:{title:"Elixir function clause ordering",lines:["def classify(_), do: :any","def classify(0), do: :zero","def classify(n) when is_integer(n), do: :integer"],bugLine:1,input:{value:0,expected:"zero"},prompt:"The zero-specific function clause must handle zero.",why:"Line 1 is an unguarded function clause matching every argument; later clauses are shadowed. Put the specific clause first."},
      fsharp:{title:"F# match clause ordering",lines:["let classify value =","    match value with","    | _ -> \"any\"","    | Some 0 -> \"zero\"","    | Some n -> string n"],bugLine:3,input:{value:"Some 0",expected:"zero"},prompt:"The Some 0 branch must be reached for that option value.",why:"Line 3 is a wildcard that matches before the more specific Some 0 clause, making it unreachable."},
      cobol:{title:"COBOL array boundary",lines:["01 ITEMS.","   05 ITEM PIC 9 OCCURS 3 TIMES.","PERFORM VARYING I FROM 1 BY 1 UNTIL I >= 3","    DISPLAY ITEM(I)","END-PERFORM"],bugLine:3,input:{items:[1,2,3],expectedDisplayed:3},prompt:"All three 1-based occurrences must be displayed.",why:"Line 3 stops when I reaches 3, before the body displays occurrence 3. Use a termination condition that allows the last valid index."},
      graphql:{title:"GraphQL resolver fan-out",lines:["query {","  books {","    id","    author { id name }","  }","}"],bugLine:4,input:{bookCount:100,authorResolverBatches:false},prompt:"The service should avoid one author lookup per returned book.",why:"Line 4 requests a nested author field whose per-book resolver can issue one query per book. Batch the resolver or prefetch the authors; GraphQL itself does not generate a SQL join."},
      solidity:{title:"Solidity checks-effects-interactions",lines:["function withdraw() external {","    uint256 amount = balances[msg.sender];","    (bool ok,) = msg.sender.call{value: amount}(\"\");","    require(ok);","    balances[msg.sender] = 0;","}"],bugLine:3,input:{balance:5,recipientCanReenter:true},prompt:"The balance must be updated before external control is transferred.",why:"Line 3 performs an external call before clearing the caller's balance, allowing a recipient to re-enter while the old balance remains available. Apply effects before interactions and consider a reentrancy guard."},
      gdscript:{title:"Godot physics update callback",lines:["extends CharacterBody2D","","func _process(delta):","    velocity.y += gravity * delta","    move_and_slide()"],bugLine:3,input:{physicsMovement:true},prompt:"Physics body movement should use the fixed-step physics callback.",why:"Line 3 places physics integration in the variable-frame `_process` callback. Move it to `_physics_process(delta)` so the update uses the fixed physics timestep."},
      julia:{title:"Julia return-type stability",lines:["function label_value(x)","    if x > 0","        return x","    else","        return \"none\"","    end","end"],bugLine:5,input:{x:-1},prompt:"This hot-path function should return one stable numeric type for every input.",why:"Line 5 returns a String while the other branch returns the input number, creating a Union return type and type instability in this hot path. Keep the result type consistent or make the union explicit and intentional."},
      fortran:{title:"Fortran array upper bound",lines:["integer :: values(3)","integer :: i, total","total = 0","do i = 1, size(values) + 1","    total = total + values(i)","end do"],bugLine:4,input:{values:[2,4,6]},prompt:"The loop must visit only valid elements of the three-element array.",why:"Line 4 runs i through 4 even though the upper bound is 3, so the body accesses outside the array. Use size(values) as the upper bound."},
      groovy:{title:"Groovy null receiver",lines:["def city = customer.address.city","println city"],bugLine:1,input:{customer:null},prompt:"The code must handle an absent customer without throwing a null dereference.",why:"Line 1 dereferences `address` on a possibly null customer. Use null-safe access plus explicit handling for a missing required value."},
      nix:{title:"Nix lazy binding surprise",lines:["let","  value = builtins.abort \"missing\";","in","  value"],bugLine:4,input:{expected:42},prompt:"This fallback should evaluate to 42 when the optional value is absent.",why:"Line 4 demands `value`, which forces the aborting expression instead of returning the fallback. Keep the fallback as the body or use an explicit lazy default expression."},
      crystal:{title:"Crystal nilable return",lines:["def name_for(found : Bool) : String","  found ? \"Ada\" : nil","end"],bugLine:1,input:{found:false},prompt:"The declared return type must include every value returned by the method.",why:"Line 1 declares String, but the false branch returns Nil. Declare a nilable union or return a String on every branch."},
      vbnet:{title:"VB.NET array boundary",lines:["For i As Integer = 0 To values.Length","    Console.WriteLine(values(i))","Next"],bugLine:1,input:{values:[4,7,9]},prompt:"The loop must visit every zero-based array element exactly once.",why:"Line 1 uses an inclusive `To` bound equal to Length, so it eventually accesses values(Length), one past the last valid index. Use Length - 1 as the upper bound."}
    };
    if(map[id])return map[id];
    const family=familyFor(id);
    if(family==="hdl")return map.verilog;
    if(family==="lowlevel")return map.ada;
    if(family==="functional")return map.clojure;
    if(family==="enterprise")return map.graphql;
    return null;
  }
  function bugQuestion(id,r,ctx){
    const item=bugTemplateFor(id,ctx);
    if(!item)return mcq({topic:"bug",lesson:ctx.lesson,prompt:"Which debugging action best verifies the reported defect before changing code?",
      options:["Create a minimal counterexample, identify the first violated invariant, and preserve it as a regression test.","Change multiple conditions before reproducing the failure.","Assume the first suspicious line is always the root cause.","Use only a successful ordinary input to confirm the fix."],answer:0,
      why:["A minimal counterexample makes the root-cause hypothesis testable and regression-safe.","Multiple simultaneous edits obscure causality.","The earliest visible symptom may not be the cause.","Ordinary inputs can miss boundary defects."],trace:["Reproduce.","Minimize.","Test one hypothesis.","Add a regression case."],model:"Debugging should distinguish a symptom from a falsifiable root-cause hypothesis.",edge:"Do not claim a specific faulty line without a verified code contract."});
    const lines=item.lines.slice(),bug=item.bugLine,choices=[];
    for(let n=Math.max(1,bug-2);n<=Math.min(lines.length,bug+2)&&choices.length<4;n++)choices.push(n);
    while(choices.length<Math.min(4,lines.length)){for(let n=1;n<=lines.length&&choices.length<4;n++)if(!choices.includes(n))choices.push(n);}
    const inputSummary=show(item.input);
    return{format:"bug-line",prompt:"Spot the first line that violates the contract in "+item.title+". "+item.prompt+" Counterexample/state: "+inputSummary+". Return the one-based line number.",
      code:lines.map(function(x,i){return(i+1)+" | "+x;}).join("\n"),lineChoices:choices,correctAnswer:bug,expectedDisplay:"Line "+bug,input:item.input,
      bugExplanation:"Line "+bug+" violates the stated contract: "+item.why,
      workedTrace:["Input/state: "+inputSummary,item.why,"The earliest contract violation is displayed line "+bug+"; confirm it with the stated counterexample."],
      mentalModel:"A bug-line diagnosis is a falsifiable claim about the earliest displayed line where the actual state diverges from the contract.",
      edgeCaseRule:"Check the exact one-based displayed line, then keep this counterexample as a regression test.",explanation:item.why,
      faultyLine:bug,relatedLessonId:ctx.lesson,relatedChallengeId:null,linkedSkillId:"spot-the-bug"};
  }
  function incidentQuestion(id,ctx){
    const timeline=["A deployment begins ingesting partner records.","A timeout triggers client retries; some records appear duplicated.","Audit logs show partial completion and replay requests are queued."];
    return{format:"incident-decision",prompt:"HARD INCIDENT: A production import began duplicating partner records after a deployment. Some requests timed out after partial writes, and replay jobs are queued. Choose the immediate decision and include every recovery factor.",
      code:"Deploy -> partial write -> timeout -> client retry -> possible duplicate -> replay queue",
      input:{timeline:timeline,sideEffectsMayHaveCommitted:true,replayIsIdempotent:"unknown"},incident:{timeline:timeline,trackId:id},
      decisionOptions:[
        {id:"contain-reconcile",text:"Pause new imports with a reversible control, reconcile affected IDs from durable evidence, then replay only after deduplication is verified."},
        {id:"replay-all",text:"Replay every queued request immediately; retries will eventually converge."},
        {id:"ignore",text:"Ignore the duplicate reports until the deployment finishes."},
        {id:"delete",text:"Delete all imported records and rerun the batch without preserving evidence."}
      ],
      rubric:[{id:"contain",text:"Contain impact with a reversible pause/feature flag while preserving service state."},
        {id:"evidence",text:"Preserve request IDs, logs, and affected-record evidence before cleanup."},
        {id:"idempotency",text:"Prove deduplication/idempotency before replaying uncertain side effects."},
        {id:"regression",text:"Add a regression test for timeout-after-partial-write and monitor the recovery."}],
      correctAnswer:{decision:"contain-reconcile",factors:["contain","evidence","idempotency","regression"]},
      expectedDisplay:"contain-reconcile + contain, evidence, idempotency, regression",
      workedTrace:["A timeout does not prove the write failed; side effects may already have committed.","Pause the path with a reversible control to stop new duplicates.","Use durable request/record IDs to establish what committed.","Replay only once idempotency or deduplication is verified.","Keep a regression test and observe error/duplicate rates during recovery."],
      mentalModel:"Production recovery is a sequence of containment, evidence preservation, state reconciliation, safe replay, and prevention.",
      edgeCaseRule:"Retries are unsafe until side effects are idempotent or deduplicated; deleting evidence makes reconciliation harder.",
      explanation:"Contain first, preserve evidence, verify replay safety, and protect the failure mode with a test and monitoring.",relatedLessonId:ctx.lesson,relatedChallengeId:null,linkedSkillId:"production-incident-recovery"};
  }
  function orderGenerated(id,ctx){
    let steps;
    if(id==="plc")steps=["snapshot inputs into input image","evaluate logic top-to-bottom","write output image","commit physical outputs"];
    else if(id==="sql")steps=["FROM and JOIN","WHERE","GROUP BY","HAVING","SELECT","ORDER BY","LIMIT"];
    else if(id==="laravel")steps=["authenticate and resolve the request/resource using configured middleware","validate input and authorize the requested operation","apply changes in a service transaction","serialize the response"];
    else steps=["state input and output contract","work a small example by hand","choose the data structure and invariant","implement one operation at a time","test empty and boundary inputs"];
    return orderQuestion(id,ctx,steps,id==="plc"?"Order the PLC scan phases. This is a deterministic trace model, not a compiler.":
      id==="sql"?"Order the logical SQL query phases.":id==="laravel"?"Order a typical Laravel update flow; the precise middleware and binding order depends on app configuration.":
      "Order the problem-solving steps before implementing.");
  }
  function bridgeQuestion(id,r,ctx){
    const list=trackChallenges(id),c=list.length?pick(r,list):null,sample=c&&(c.samples||[])[0],
      test=c&&!sample&&(c.testCases||[]).find(function(x){return !x.hidden&&x.expectedOutput!==undefined;}),
      answer=sample?sample.output:test?test.expectedOutput:"State an invariant and a boundary test.",
      input=sample?sample.input:test?test.stdin||"":"Review the linked task statement.",
      related=c&&(c.relatedLessonIds||[]).find(function(x){return lessons(id).some(function(l){return l.id===x;});}),
      walk=isWalkthrough(id);
    return{format:"coding-bridge",prompt:c?"Transfer into "+c.title+". Predict the exact visible sample output before implementing; this question does not run code.":"State a linked implementation's invariant and first edge case.",
      code:c&&c.starterCode||"",input:input,correctAnswer:answer,expectedDisplay:show(answer),
      workedTrace:[sample&&sample.explanation||"Read the input/output contract and trace the sample without execution."],
      mentalModel:c&&c.editorial&&c.editorial.approach||"A coding task is a contract: parse input, preserve an invariant, handle boundaries, produce the required result.",
      edgeCaseRule:c&&c.editorial&&c.editorial.pitfalls&&c.editorial.pitfalls[0]||"Check empty input, minimum size, and a value outside the ordinary boundary.",
      explanation:"This exam item predicts a sample; it does not submit source code.",relatedLessonId:related||ctx.lesson,
      relatedChallengeId:c&&c.id||null,linkedSkillId:c&&c.topics&&c.topics[0]||"coding-transfer",
      canRunLocally:false,executionMode:walk?"walkthrough":"runner",
      walkthroughOnly:walk,externalToolGuidance:walk?externalGuidance(id):null,
      runnerRequiresInstalledToolchain:!walk,
      executionNote:walk?"Walkthrough-only: use the official external guidance listed here. The engine does not compile, run, or automatically grade code.":"The linked course is runner-backed when its optional runtime is installed; this question itself does not invoke the runner."};
  }
  function techStackRecords(){
    const catalog=root.POLYGLOT_TECH_STACKS;
    return catalog&&Array.isArray(catalog.stacks)?catalog.stacks.filter(function(x){return x&&typeof x.id==="string";}):[];
  }
  function techStackById(id){return techStackRecords().find(function(stack){return stack.id===id;})||null;}
  function techStackCourse(stack){
    const valid=new Set(Object.keys(registry()));
    return(stack.relatedCourseIds||[]).find(function(id){return valid.has(id);})||null;
  }
  function techStackFormat(num,seed){
    const slot=(num-1)%4;
    if(slot===0)return"mcq";
    if(slot===1)return"order-steps";
    if(slot===2)return"incident-decision";
    return Math.floor((num-1)/4)%2===0?"bug-line":"trace-input";
  }
  function stackLayerName(layer){return layer.technology+" — "+layer.layerName;}
  function stackMcq(stack,courseId,ctx,r,num,band,variantIndex,avoidVariantKey){
    const layers=Array.isArray(stack.layers)?stack.layers:[];
    if(layers.length<4)return mcq({topic:"tech-stacks",lesson:ctx.lesson,prompt:"Which boundary should own the responsibility named in the scenario?",
      options:["The application layer","The data layer","The delivery layer","The observability layer"],answer:0,
      why:["This question asks for the service that applies the stated domain rule.","Persistence stores durable state but does not decide the authorization rule.","Delivery routes or hosts traffic; it does not implement domain policy.","Observability records behavior but does not own the request decision."],
      trace:["Read the responsibility in the scenario.","Separate policy decisions from storage, delivery, and measurement."],model:"Assign each responsibility to the layer that owns its contract."});
    if(band==="Hard"){
      const bottlenecks=stack.deepDiveNotes.scalingBottlenecks||[],focusIndex=bottlenecks.length?Math.abs(Number(variantIndex)||0)%bottlenecks.length:0;
      let selectedIndex=focusIndex;
      if(avoidVariantKey==="constraint:"+focusIndex&&bottlenecks.length>1)selectedIndex=(focusIndex+1)%bottlenecks.length;
      const selectedBottleneck=bottlenecks[selectedIndex]||stack.tagline;
      const others=techStackRecords().filter(function(x){return x.id!==stack.id;});
      const hasRequiredLayer=function(candidate,required){
        return(candidate.layers||[]).some(function(layer){
          return layer.layerName===required.layerName&&layer.technology===required.technology;
        });
      };
      const uniqueRequirements=layers.filter(function(layer){
        return !others.some(function(candidate){return hasRequiredLayer(candidate,layer);});
      });
      const requirementPool=uniqueRequirements.length?uniqueRequirements:layers;
      const requirementIndex=Math.abs(Number(variantIndex)||0)%requirementPool.length;
      const requiredLayer=requirementPool[requirementIndex];
      const eligible=others.filter(function(candidate){return !hasRequiredLayer(candidate,requiredLayer);});
      const sameDomain=eligible.filter(function(x){return x.domain===stack.domain;});
      const pool=(sameDomain.length>=3?sameDomain:eligible).slice(),alternatives=[];
      while(pool.length&&alternatives.length<3){const item=pick(r,pool);alternatives.push(item);pool.splice(pool.indexOf(item),1);}
      while(alternatives.length<3)alternatives.push(stack);
      const candidates=[stack].concat(alternatives),options=[],why=[];
      candidates.forEach(function(candidate,index){
        options.push(candidate.name+" — "+candidate.tagline);
        why.push(index===0?"This guide declares the required "+requiredLayer.layerName+" component ("+requiredLayer.technology+") and matches the stated use case: "+stack.deepDiveNotes.whenToUse:
          candidate.name+" does not declare the required "+requiredLayer.layerName+" component ("+requiredLayer.technology+"); its other strengths cannot satisfy that explicit constraint.");
      });
      const order=options.map(function(_,i){return i;});
      for(let i=order.length-1;i>0;i--){const j=Math.floor(r()*(i+1)),tmp=order[i];order[i]=order[j];order[j]=tmp;}
      const orderedOptions=order.map(function(i){return options[i];}),orderedWhy=order.map(function(i){return why[i];});
      const prompt="Hard architecture selection. The team has this constraint: "+stack.deepDiveNotes.whenToUse+" The design must use the "+requiredLayer.layerName+" component "+requiredLayer.technology+". Its scale/failure context is "+selectedBottleneck+" Which study guide satisfies the named component constraint and is the most direct starting fit? Compare declared components and use case, not popularity.";
      return mcq({topic:"tech-stacks",lesson:ctx.lesson,prompt:prompt,options:orderedOptions,answer:order.indexOf(0),why:orderedWhy,
        input:{useCase:stack.deepDiveNotes.whenToUse,requiredLayer:requiredLayer,scalingContext:selectedBottleneck},
        trace:["Extract the named layer and exact technology requirement.","Compare each candidate's declared layers against that requirement.","Among candidates that satisfy it, match the stated use case, then validate operational and security constraints."],
        model:"Stack selection is conditional: match workload and team constraints, then test the assumptions against the actual system.",
        edge:"A matching study guide is not proof of suitability; benchmark and threat-model the deployed design.",explanation:"The selected guide's use case aligns most directly with the constraint; alternatives optimize different operating assumptions.",stackVariantKey:"constraint:"+selectedIndex,
        });
    }
    let targetIndex=Math.floor(r()*layers.length);
    if(band==="Easy"&&avoidVariantKey==="layer:"+targetIndex)targetIndex=(targetIndex+1)%layers.length;
    const focus=layers[targetIndex];
    if(band==="Easy"){
      const choices=layers.map(stackLayerName),why=layers.map(function(layer,index){
        return index===targetIndex?"This layer owns the requested "+focus.layerName.toLowerCase()+" responsibility: "+focus.role:
          layer.technology+" is the "+layer.layerName+" layer; it is a real stack component but does not own the requested "+focus.layerName.toLowerCase()+" responsibility.";
      });
      return mcq({topic:"tech-stacks",lesson:ctx.lesson,prompt:"In "+stack.name+", which layer owns this responsibility: "+focus.role,
        options:choices,answer:targetIndex,why:why,input:{responsibility:focus.role,layerIndex:targetIndex},stackVariantKey:"layer:"+targetIndex,
        trace:["Name the responsibility in the prompt.","Compare it with each layer's stated role.","Select the layer whose role directly owns that responsibility."],
        model:"A stack is a set of boundaries with different responsibilities; technology names alone do not define the boundary.",
        edge:"Some products combine roles, but an answer should still identify the declared owner and its contract.",explanation:focus.technology+" is the "+focus.layerName+" layer for this responsibility."});
    }
    let secondIndex=(targetIndex+1+Math.floor(r()*(layers.length-1)))%layers.length;
    if(avoidVariantKey==="pair:"+targetIndex+":"+secondIndex){secondIndex=(secondIndex+1)%layers.length;if(secondIndex===targetIndex)secondIndex=(secondIndex+1)%layers.length;}
    const first=focus,second=layers[secondIndex],
      pairs=[[first,second]],alternatives=[];
    for(let i=0;i<layers.length;i++)for(let j=i+1;j<layers.length;j++){
      const pair=[layers[i],layers[j]];
      if(pair.includes(first)&&pair.includes(second))continue;
      alternatives.push(pair);
    }
    while(alternatives.length&&pairs.length<4){const index=Math.floor(r()*alternatives.length);pairs.push(alternatives.splice(index,1)[0]);}
    const options=pairs.map(function(pair){return pair[0].technology+" + "+pair[1].technology;}),answer=0,why=pairs.map(function(pair,index){
      return index===answer?"Together these layers cover both "+first.layerName.toLowerCase()+" and "+second.layerName.toLowerCase()+" in the stated flow.":
        "This pairing omits at least one required layer ("+first.layerName.toLowerCase()+" or "+second.layerName.toLowerCase()+"); its selected components own "+pair[0].layerName.toLowerCase()+" and "+pair[1].layerName.toLowerCase()+" instead.";
    });
    return mcq({topic:"tech-stacks",lesson:ctx.lesson,prompt:"Medium architecture trade-off for "+stack.name+": a request must satisfy both "+first.layerName.toLowerCase()+" ("+first.role+") and "+second.layerName.toLowerCase()+" ("+second.role+"). Which two-layer pairing covers both responsibilities?",
      options:options,answer:answer,why:why,input:{requiredLayers:[first.layerName,second.layerName]},stackVariantKey:"pair:"+targetIndex+":"+secondIndex,
      trace:["Split the scenario into its two responsibilities.","Map each responsibility to the stack layer that owns it.","Reject a pairing that substitutes another layer's role."],
      model:"A multi-layer design question is solved by mapping each required responsibility to its owner, then checking the interaction boundary.",
      edge:"Pairing two components does not guarantee a safe transaction or a performant query; verify their contract and failure behavior.",
      explanation:"The matching pair covers both named responsibilities without confusing storage, delivery, or compute roles."});
  }
  function stackIncident(stack,r,band,ctx){
    const modes=["cache stampede","N+1 query amplification","serverless cold-start burst","split-brain writer conflict","reentrancy callback"],
      forced=stack.id==="evm-web3"?"reentrancy callback":stack.id==="graphql-federation"?"N+1 query amplification":stack.id==="aws-serverless"?"serverless cold-start burst":null,
      mode=forced||pick(r,modes),rps=band==="Easy"?int(r,8,40):band==="Medium"?int(r,180,900):int(r,2500,12000),
      payloadKb=band==="Easy"?int(r,1,8):band==="Medium"?int(r,16,128):int(r,256,2048),
      consistency=band==="Easy"?"eventual reads are acceptable":pick(r,["read-your-writes is required","a single authoritative writer is required","stale data is acceptable for at most 30 seconds"]),
      teamSize=band==="Easy"?int(r,4,8):band==="Medium"?int(r,3,6):int(r,1,3);
    let scenario,decisionId,factors,rubric;
    if(mode==="cache stampede"){
      scenario="A cold shared cache receives "+rps+" requests/second with "+payloadKb+" KB responses. The origin is already near its connection limit; "+consistency+". A synchronized expiry causes concurrent misses.";
      decisionId="coalesce-and-bound";factors=["coalesce","jitter","bound-origin","observe"];
      rubric=[{id:"coalesce",text:"Coalesce same-key misses or use single-flight refresh.",feedback:"Use per-key request coalescing so one refresh serves concurrent readers."},{id:"jitter",text:"Add bounded TTL jitter or stagger refreshes.",feedback:"Jitter reduces synchronized expiry; choose it within the freshness contract."},{id:"bound-origin",text:"Cap origin concurrency and protect the database pool.",feedback:"Bounded concurrency prevents cache misses from overwhelming the origin."},{id:"observe",text:"Measure hit ratio, origin saturation, and stale/failure responses.",feedback:"Observe both cache effectiveness and downstream saturation during rollout."}];
    }else if(mode==="N+1 query amplification"){
      scenario="A "+rps+" RPS GraphQL page returns "+payloadKb+" KB and triggers one query per parent row. "+consistency+". The service team has "+teamSize+" engineers and p95 latency is rising.";
      decisionId="batch-and-bound";factors=["measure-query-count","batch-fetch","bound-page","verify-plan"];
      rubric=[{id:"measure-query-count",text:"Capture resolver query count and representative trace.",feedback:"Measure per-request query count before choosing a fix."},{id:"batch-fetch",text:"Batch or join the related lookup with request-scoped authorization.",feedback:"Batching avoids per-row round trips while preserving authorization scope."},{id:"bound-page",text:"Set page/depth/complexity limits and bound response size.",feedback:"Bound fan-out and payload so a valid query cannot exhaust service capacity."},{id:"verify-plan",text:"Check SQL/query plan and test the worst permitted page.",feedback:"Confirm the generated plan and query count under the maximum allowed shape."}];
    }else if(mode==="serverless cold-start burst"){
      scenario="A serverless API jumps to "+rps+" RPS with "+payloadKb+" KB payloads. "+consistency+". Cold-start p95 rises while the database allows only a fixed number of connections; the team has "+teamSize+" engineers on call.";
      decisionId="measure-and-cap";factors=["separate-cold-warm","cap-concurrency","budget-payload","targeted-capacity"];
      rubric=[{id:"separate-cold-warm",text:"Separate cold-start latency from steady-state latency.",feedback:"Use distinct cold and warm measurements before changing capacity."},{id:"cap-concurrency",text:"Cap function concurrency to downstream connection capacity.",feedback:"A concurrency cap protects the constrained database from burst fan-out."},{id:"budget-payload",text:"Set and validate payload/timeout bounds.",feedback:"Large payloads and long timeouts consume capacity and increase tail latency."},{id:"targeted-capacity",text:"Use measured provisioned/warm capacity only for the required latency window.",feedback:"Targeted warm capacity may help latency, but validate cost and actual demand."}];
    }else if(mode==="split-brain writer conflict"){
      scenario="Two regions report writable leaders at "+rps+" updates/second with "+payloadKb+" KB records. "+consistency+". The "+teamSize+"-person team sees conflicting versions after a network partition.";
      decisionId="fence-and-reconcile";factors=["fence-writer","identify-authority","reconcile-evidence","restore-invariant"];
      rubric=[{id:"fence-writer",text:"Stop or fence one writer before accepting further conflicting writes.",feedback:"Fence writes first so conflict volume cannot continue to grow."},{id:"identify-authority",text:"Choose the documented authority/consistency policy.",feedback:"State the source-of-truth rule before reconciliation."},{id:"reconcile-evidence",text:"Preserve logs and reconcile by stable record/version IDs.",feedback:"Retain evidence and identify conflicts using durable versions, not last-arrival guesses."},{id:"restore-invariant",text:"Resume only after consistency checks and replication health pass.",feedback:"Verify invariants and replication health before reopening writes."}];
    }else{
      scenario="A contract handles "+rps+" calls/second and an external callback of "+payloadKb+" bytes. "+consistency+". The "+teamSize+"-person on-call team observes a callback re-entering before state updates.";
      decisionId="contain-and-fix-effects";factors=["contain-risk","checks-effects-interactions","guard-invariants","test-and-monitor"];
      rubric=[{id:"contain-risk",text:"Pause or limit the affected entry point while preserving chain evidence.",feedback:"Use a reversible containment path and keep transaction evidence."},{id:"checks-effects-interactions",text:"Record effects before the external interaction and check the call result.",feedback:"Update state before handing control to an external contract, then handle failure deliberately."},{id:"guard-invariants",text:"Add an appropriate reentrancy guard and verify authorization/invariants.",feedback:"A guard can add defense in depth but does not replace sound state ordering."},{id:"test-and-monitor",text:"Add adversarial callback tests and monitor the deployed version.",feedback:"Test nested callbacks and verify the exact deployed bytecode/version."}];
    }
    const correctText="Choose the reversible, evidence-led response for "+mode+" and state every required control.";
    const decisionOptions=[{id:decisionId,text:correctText,whyWrong:null},
      {id:"scale-blindly",text:"Increase concurrency immediately and rely on retries to smooth the incident.",whyWrong:"This can amplify pressure or duplicate side effects without checking the stated bottleneck."},
      {id:"clear-state",text:"Clear cached/queued/state records first, then inspect what changed.",whyWrong:"Destructive cleanup removes evidence and can create further inconsistency."},
      {id:"ignore-limits",text:"Keep all traffic and remove limits until the p95 alert clears.",whyWrong:"Removing bounds worsens overload and does not establish a safe recovery condition."}];
    const extra="RPS="+rps+", payload="+payloadKb+" KB, consistency="+consistency+", on-call team="+teamSize+".";
    return{format:"incident-decision",prompt:(band==="Hard"?"Hard multi-constraint incident: ":band==="Medium"?"Medium production incident: ":"Easy incident triage: ")+scenario+" "+extra+" Choose the decision and every rubric factor.",
      code:"Observe -> contain -> preserve evidence -> apply a bounded fix -> verify recovery",input:{failureMode:mode,rps:rps,payloadKb:payloadKb,consistency:consistency,teamSize:teamSize},
      incident:{stackId:stack.id,failureMode:mode,parameters:{rps:rps,payloadKb:payloadKb,consistency:consistency,teamSize:teamSize}},
      decisionOptions:decisionOptions,rubric:rubric,correctAnswer:{decision:decisionId,factors:factors},
      expectedDisplay:decisionId+" + "+factors.join(", "),
      workedTrace:["Record the observed failure mode and constraints: "+extra,"Identify the resource or invariant that is currently at risk.","Contain impact with a reversible action before destructive repair.","Apply the scenario-specific controls: "+rubric.map(function(x){return x.text;}).join(" "),"Verify recovery with bounded load, durable evidence, and telemetry."],
      mentalModel:"Incident decisions combine containment, evidence, a constraint-aware repair, and verification; a single scaling action rarely addresses all four.",
      edgeCaseRule:"Retries, cache invalidation, failover, and external callbacks can repeat or reorder side effects; state the consistency and idempotency assumptions.",
      whyChosenWrong:"A weaker decision ignores at least one stated constraint; the rubric names the containment, correctness, capacity, and verification factors required.",
      explanation:"The selected decision is only complete when all scenario-specific rubric factors are stated.",relatedLessonId:ctx.lesson,linkedSkillId:stack.id};
  }
  function stackBugTemplate(stack,r,band,variantIndex){
    const variant=Math.abs(Number(variantIndex)||0);
    if(stack.id==="evm-web3")return{title:"Solidity withdrawal ordering",contract:"Update balance effects before transferring control to the recipient; guard the invariant against a callback.",
      lines:["function withdraw() external {","  uint256 amount = balances[msg.sender];","  (bool ok, ) = msg.sender.call{value: amount}(\"\");","  require(ok, \"transfer failed\");","  balances[msg.sender] = 0;","}"],bug:3,input:{balance:1+variant%17,recipientCanCallBack:true,withdrawalCase:variant},why:"The external call on this line transfers control before the balance is cleared, so a reentrant call can observe the old balance. Apply checks-effects-interactions and handle transfer failure without losing state."};
    if(stack.id==="graphql-federation"){const maxDepth=8+(variant%4)*2,nestedDepth=maxDepth*2+3;return{title:"GraphQL gateway query limits",contract:"Every public operation must have a finite maximum depth and cost.",
      lines:["gateway:","  max_depth: "+maxDepth,"  max_cost: 500","  depth_limit: unlimited","  introspection: policy-controlled"],bug:4,input:{nestedDepth:nestedDepth,configuredMaximum:maxDepth,queryCase:variant},why:"This line disables the required depth bound even though a different max_depth field is present; a deep nested query can still trigger excessive resolver fan-out."};}
    if(stack.id==="aws-serverless"){const budget=60+(variant%4)*20,burst=1800+(variant%5)*300;return{title:"Serverless downstream capacity",contract:"Function concurrency must not exceed the database's safe connection budget.",
      lines:["function: order-reader","  database_connections_per_instance: 2","  max_concurrency: unlimited","  timeout_seconds: 8","  payload_limit_kb: 256"],bug:3,input:{databaseConnectionBudget:budget,connectionsPerInstance:2,trafficBurstRps:burst,loadCase:variant},why:"An unlimited concurrency setting lets invocations create more database connections than the stated budget. Cap concurrency below the safe connection budget and retain headroom for other clients."};}
    if(stack.id==="kubernetes-cloud-native"){const replicas=2+variant%4;return{title:"SQLite writer replicas in Kubernetes",contract:"This deployment requires concurrent writes from "+replicas+" replicas and a database with safe multi-writer semantics.",
      lines:["workload:","  database: SQLite","  writer_replicas: "+replicas,"  volume_mode: shared-network-filesystem","  write_mode: concurrent"],bug:3,input:{replicas:replicas,concurrentWriters:true,rolloutCase:variant},why:"SQLite is configured as a single-file embedded database, not a safe shared multi-writer service for independent replicas on a network filesystem. Use a server database or redesign ownership to one writer."};}
    const templates=[
      {title:"Cache freshness configuration",contract:"A cached value must expire within "+(30+(variant%6)*10)+" seconds and be invalidated after writes.",lines:["cache_policy:","  key_scope: tenant_and_record","  ttl_seconds: unlimited","  invalidate_on_write: true","  max_payload_kb: 128"],bug:3,input:{requiredMaxTtlSeconds:30+(variant%6)*10,configuredTtl:"unlimited",sampleCase:variant},why:"This line permits an unbounded cache lifetime, violating the stated freshness contract. Set a finite TTL at or below the limit and test write invalidation."},
      {title:"At-least-once queue delivery",contract:"A retryable job must not duplicate the durable side effect when the broker redelivers it.",lines:["queue:","  delivery: at_least_once","  retry_limit: "+(2+variant%6),"  idempotency_key: absent","  dead_letter_after: 5"],bug:4,input:{deliveries:2+variant%5,sameJobId:true,retryCase:variant},why:"This line leaves the job without an idempotency key, so redelivery can repeat a committed side effect. Persist a stable operation ID and enforce uniqueness at the write boundary."},
      {title:"Connection pool and query fan-out",contract:"A request for a page must use a bounded query count independent of the number of rows.",lines:["handler:","  page_size_limit: "+(25+(variant%6)*25),"  parent_query: 1","  child_lookup: per_parent","  statement_timeout_ms: 1500"],bug:4,input:{rows:25+(variant%6)*25,queries:26+(variant%6)*25},why:"This line configures one child query per parent, making the query count grow with page size. Batch or join the lookup and verify the plan at the maximum page size."}
    ];
    const eligible=templates.filter(function(x){return band==="Easy"?x.title!=="At-least-once queue delivery":true;});
    return pick(r,eligible);
  }
  function stackBugQuestion(stack,ctx,r,band,variantIndex){
    const item=stackBugTemplate(stack,r,band,variantIndex),lines=item.lines.slice(),bug=item.bug,
      choices=[],lineDiagnostics=[];
    for(let n=Math.max(1,bug-2);n<=Math.min(lines.length,bug+2)&&choices.length<4;n++)choices.push(n);
    while(choices.length<4)for(let n=1;n<=lines.length&&choices.length<4;n++)if(!choices.includes(n))choices.push(n);
    choices.forEach(function(line){lineDiagnostics.push({line:line,defect:line===bug,explanation:line===bug?"Line "+line+" is the first contract violation: "+item.why:"Line "+line+" may be involved in the configuration, but it does not create the stated failure; the contract is first violated at line "+bug+"."});});
    const code=lines.map(function(line,index){return(index+1)+" | "+line;}).join("\n");
    return{format:"bug-line",prompt:"Architecture/config diagnosis for "+stack.name+": "+item.contract+" "+item.title+" Return the one-based displayed line that first violates the contract.",
      code:code,input:item.input,lineChoices:choices,lineDiagnostics:lineDiagnostics,correctAnswer:bug,expectedDisplay:"Line "+bug,
      faultyLine:bug,bugExplanation:"Line "+bug+" violates the stated architecture contract: "+item.why,
      workedTrace:["Input/state: "+show(item.input),"The contract requires: "+item.contract,"Read the numbered configuration from top to bottom; the first conflicting setting is line "+bug+".",item.why],
      mentalModel:"A configuration defect is a mismatch between a declared invariant and the earliest setting or operation that violates it.",
      edgeCaseRule:"Keep the configuration semantics explicit; compare the exact one-based line with the workload and failure assumptions.",
      whyChosenWrong:"A nearby line may be relevant but does not violate the stated invariant first; use the line-specific diagnostics and counterexample.",
      explanation:item.why,relatedLessonId:ctx.lesson,linkedSkillId:stack.id};
  }
  function stackTraceQuestion(stack,ctx,r,band,variantIndex,avoidVariantKey){
    const hard=band==="Hard",tenant=pick(r,["north","south","blue","green"]),other=pick(r,["amber","violet","gold"]),requests=hard?int(r,500,4000):band==="Medium"?int(r,30,250):int(r,1,12),
      cases=["a warm shared-cache hit","a tenant switch reusing the same record identifier","a cache restore containing another tenant's entry","concurrent requests populating an unscoped key"];
    let caseIndex=Math.abs(Number(variantIndex)||0)%cases.length;
    if(avoidVariantKey==="trace:"+caseIndex)caseIndex=(caseIndex+1)%cases.length;
    const requestCase=cases[caseIndex],cacheKey="profile:42",input={requestCase:requestCase,requestedTenant:tenant,cacheKey:cacheKey,cachedTenant:other,requestsDuringMiss:requests,authorizationBeforeLookup:false},
      code="ARCHITECTURE PSEUDOCODE (not executable)\n1. cache_key = \"profile:\" + record_id\n2. value = shared_cache.get(cache_key)\n3. if missing: load by tenant_id and record_id; then cache under cache_key\n4. return value",
      trace=["Scenario: "+requestCase+". The lookup key is "+cacheKey+" and does not include tenant "+tenant+".","The shared cache already holds the same key for tenant "+other+".","Because authorization is not checked before the cache lookup, the cached value is returned without a tenant-scoped database read.","Result: cross-tenant cached record exposure; include tenant scope in the key and authorize before returning data."],
      answer="cross-tenant cached record exposure";
    return{format:"trace-input",prompt:(hard?"Hard multi-step trace: ":band==="Medium"?"Medium architecture trace: ":"Easy architecture trace: ")+"Case: "+requestCase+". Predict the first observed failure in this shared-cache path. The record key is reused across tenants; determine what the requester receives.",
      code:code,input:input,correctAnswer:answer,expectedDisplay:answer,workedTrace:trace,
      mentalModel:"A shared cache is part of the authorization boundary when key selection can return another principal's data.",
      edgeCaseRule:"Cache keys should include every authorization-relevant dimension, and access checks must precede disclosure.",
      whyChosenWrong:"The trace follows the actual cache key and authorization order; a generic cache miss or stale value does not explain the cross-tenant disclosure.",
      explanation:"The key omits tenant identity and the cache is read before authorization, so a value written for another tenant can be returned.",
      relatedLessonId:ctx.lesson,linkedSkillId:stack.id,stackVariantKey:"trace:"+caseIndex};
  }
  function techStackQuestion(session,courseId,num,seed,flags,ctx,r){
    const stackId=flags&&flags.stackId||session.stackIds[(num-1)%session.stackIds.length],stack=techStackById(stackId);
    if(!stack)throw new Error("Tech Stack exam references an unavailable stack: "+stackId);
    const band=ctx.difficulty||"Medium",format=flags&&flags.stackFormat||techStackFormat(num,seed),variantIndex=flags&&Number.isFinite(flags.variantIndex)?flags.variantIndex:num;let q;
    if(format==="mcq")q=stackMcq(stack,courseId,ctx,r,num,band,variantIndex,flags&&flags.avoidStackVariantKey);
    else if(format==="order-steps"){
      const steps=stack.architectureFlow.steps.slice(0,band==="Easy"?3:stack.architectureFlow.steps.length);
      if(band==="Hard")steps.push("Verify outcome telemetry and preserve rollback evidence.");
      const flowCases=["a normal request or operating cycle","a cache miss or delayed dependency","a retry after the caller receives a timeout","a rollout where health checks precede traffic"];
      let flowCaseIndex=Math.abs(variantIndex)%flowCases.length;
      if(flags&&flags.avoidStackVariantKey==="flow:"+flowCaseIndex)flowCaseIndex=(flowCaseIndex+1)%flowCases.length;
      const flowCase=flowCases[flowCaseIndex];
      const canonical=steps.map(function(text,index){return{id:"stack-step-"+index,text:text};}),shuffled=canonical.slice();
      for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(r()*(i+1)),tmp=shuffled[i];shuffled[i]=shuffled[j];shuffled[j]=tmp;}
      q={format:"order-steps",prompt:(band==="Hard"?"Hard lifecycle ordering: ":band==="Medium"?"Medium lifecycle ordering: ":"Easy lifecycle ordering: ")+(band==="Easy"?"Order the first three declared lifecycle steps for ":"Order the request/deployment/data flow for ")+stack.name+". Context: "+flowCase+". Preserve the dependency order described by the architecture.",
        code:stack.architectureFlow.diagram,input:{failurePath:stack.architectureFlow.failurePath,flowCase:flowCase},orderItems:shuffled,
        correctAnswer:canonical.map(function(x){return x.id;}),expectedDisplay:canonical.map(function(x){return x.text;}).join(" -> "),
        workedTrace:canonical.map(function(x,index){return(index+1)+". "+x.text;}),
        mentalModel:"Later steps consume validated or durable results from earlier boundaries; a deployment or data pipeline also needs an observable recovery point.",
        edgeCaseRule:"Do not mark a request successful before the required durable commit; define what is retried and what is rolled back.",
        whyChosenWrong:"A swapped step consumes data or authority before its prerequisite has completed.",explanation:"The canonical sequence follows the stack's declared flow: "+canonical.map(function(x){return x.text;}).join(" -> "),relatedLessonId:ctx.lesson,linkedSkillId:stack.id,stackVariantKey:"flow:"+flowCaseIndex};
    }else if(format==="incident-decision")q=stackIncident(stack,r,band,ctx);
    else if(format==="bug-line")q=stackBugQuestion(stack,ctx,r,band,variantIndex);
    else q=stackTraceQuestion(stack,ctx,r,band,variantIndex,flags&&flags.avoidStackVariantKey);
    q.stackId=stack.id;q.stackName=stack.name;q.stackDomain=stack.domain;q.stackFormat=format;
    q.topic="Tech Stack: "+stack.name+" / "+format;
    if(!q.whyChosenWrong)q.whyChosenWrong="For each rejected option, identify the layer, invariant, or failure assumption it violates.";
    if(!Array.isArray(q.workedTrace)||!q.workedTrace.length)q.workedTrace=["Trace the selected stack's architecture from its stated input through the durable or observable result."];
    q.hints=format==="mcq"?["Hint 1: Name the responsibility the scenario requires, then identify the layer that owns that contract.","Hint 2: Eliminate components that store, deliver, or observe the result when the question asks who performs the domain or request work."]:
      format==="order-steps"?["Hint 1: Find the first boundary that receives the request or data and identify what it must validate before forwarding.","Hint 2: Place durable writes before success responses, and put downstream consumers after the data they need."]:
      format==="incident-decision"?["Hint 1: Separate the visible symptom from the constrained resource or invariant in the scenario.","Hint 2: Choose a reversible containment step, then include controls for correctness, capacity, and recovery evidence."]:
      format==="bug-line"?["Hint 1: Restate the explicit architecture contract as a bound or ordering rule.","Hint 2: Scan the numbered lines for the first value or operation that violates that rule, then test it with the supplied workload."]:
      ["Hint 1: Track the request identity and authorization-relevant dimensions as the cache key is formed.","Hint 2: Compare the tenant on the stored value with the tenant on the current request before returning the cached result."];
    return q;
  }
  function generate(session,id,topic,num,seed,flags){
    const r=random(seed),ctx=contextFor(session,id,topic,num);
    ctx.difficulty=session.nextDifficulty;
    const slot=num%13;
    let q;
    if(session.mode==="tech-stacks")q=techStackQuestion(session,id,num,seed,flags,ctx,r);
    else if(flags&&flags.forceFamily){
      if(topic==="incident")q=incidentQuestion(id,ctx);
      else if(topic==="bug")q=bugQuestion(id,r,ctx);
      else if(topic==="sqlJoin"||topic==="sqlGroup"||topic==="sqlHaving"||topic==="sqlWindow")q=sqlQ(topic,r,ctx);
      else if(topic.indexOf("plc")===0)q=plcQ(topic,r,ctx);
      else q=familyQuestion(id,topic,r,ctx)||specialQuestion(id,topic,r,ctx)|| (topic==="loops"?loopQ(id,r,ctx):topic==="prefix"?prefixQ(id,r,ctx):
        topic==="brackets"?bracketsQ(r,ctx):topic==="logic"?logicQ(id,ctx,r):topic==="alias"?aliasQ(id,r,ctx):
        topic==="division"?divisionQ(id,ctx):complexityQ(ctx,r));
    }else if(topic==="incident")q=incidentQuestion(id,ctx);
    else if(slot===7)q=distinctionQ(id,r,ctx);
    else if(slot===8)q=harvestedQ(id,r,ctx);
    else if(slot===9)q=bugQuestion(id,r,ctx);
    else if(slot===10)q=orderGenerated(id,ctx);
    else if(slot===11)q=bridgeQuestion(id,r,ctx);
    else if(slot===12)q=retentionQ(id,r,ctx);
    else if(session.nextDifficulty==="Hard"&&num%6===0&&id!=="plc")q=incidentQuestion(id,ctx);
    else if(topic==="sqlJoin"||topic==="sqlGroup"||topic==="sqlHaving"||topic==="sqlWindow")q=sqlQ(topic,r,ctx);
    else if(topic.indexOf("plc")===0)q=plcQ(topic,r,ctx);
    else q=familyQuestion(id,topic,r,ctx)||specialQuestion(id,topic,r,ctx)|| (topic==="loops"?loopQ(id,r,ctx):topic==="prefix"?prefixQ(id,r,ctx):
      topic==="brackets"?bracketsQ(r,ctx):topic==="logic"?logicQ(id,ctx,r):topic==="alias"?aliasQ(id,r,ctx):
      topic==="division"?divisionQ(id,ctx):complexityQ(ctx,r));
    if(session.mode==="gauntlet"&&num%5===0)q=bossQuestion(id,r,ctx);
    q.id="adaptive-"+id+"-"+String(seed).replace(/[^A-Za-z0-9_-]/g,"-");
    q.courseId=id;q.trackName=courseName(id);
    q.topicId=q.stackId?"tech-stack:"+q.stackId+":"+q.stackFormat:topic;
    q.topic=q.stackId?"Tech Stack: "+q.stackName+" / "+q.stackFormat:q.format==="incident-decision"?NAMES.incident:NAMES[topic]||topic;
    q.difficulty=(session.mode==="gauntlet"&&num%5===0)?"Hard":q.difficulty||(session.nextDifficulty||"Medium");
    q.ratingAtIssue=session.ratings[id]||1000;q.seed=seed;q.sessionId=session.id;q.sequence=num;q.family=q.stackId?"tech-stacks":topic;
    const validLessons=new Set(lessons(id).map(function(x){return x.id;}));
    if(!validLessons.has(q.relatedLessonId))q.relatedLessonId=ctx.lesson&&validLessons.has(ctx.lesson)?ctx.lesson:null;
    if(q.relatedChallengeId&&!trackChallenges(id).some(function(x){return x.id===q.relatedChallengeId;}))q.relatedChallengeId=null;
    const walk=isWalkthrough(id)||Boolean(q.stackId);
    q.canRunLocally=q.canRunLocally===undefined?(RUNNER.includes(id)&&!walk):q.canRunLocally&&!walk;
    q.executionMode=walk?"walkthrough":q.executionMode||"runner";
    q.walkthroughOnly=walk;q.isBoss=session.mode==="gauntlet"&&num%5===0;
    q.runnerRequiresInstalledToolchain=!q.walkthroughOnly&&!q.stackId;
    q.externalToolGuidance=isWalkthrough(id)?externalGuidance(id):q.stackId?"Architecture study guide only; consult the official documentation for the technologies in this stack before hands-on work.":null;
    q.executionNote=q.stackId?"The exam grades architecture decisions; it does not compile or deploy this tech stack. Use official platform tools for hands-on verification.":q.executionNote||(q.walkthroughOnly
      ?"Walkthrough-only: consult the external tool guidance; this engine does not compile, run, or automatically grade learner code."
      :"Runner-backed track when the optional runtime is installed; this generated exam question does not execute code.");
    if(q.format==="mcq")shuffleMcq(q,id,r);
    q.hints=Array.isArray(q.hints)&&q.hints.length>=2?q.hints.slice(0,2):[
      "Hint 1: Identify the rule or invariant that controls this question, then trace one operation at a time.",
      "Hint 2: Recheck the boundary and compare the state immediately before and after the final step." + (q.format==="bug-line"?" Use the displayed one-based line numbers.":"")
    ];
    q.traceMetadata={stepCount:Array.isArray(q.workedTrace)?q.workedTrace.length:0,
      hasInput:q.input!==undefined,lineNumberBase:q.format==="bug-line"?1:null,
      traceKind:q.format==="incident-decision"?"state-timeline":q.format==="bug-line"?"line-diagnosis":"execution-trace"};
    q.isSpiralReview=Boolean(flags&&flags.isSpiralReview);q.reviewOfQuestionId=flags&&flags.reviewOfQuestionId||null;
    q.responseFormat=q.format;return q;
  }
  function bossQuestion(id,r,ctx){
    if(id==="plc")return plcQ("plcState",r,ctx);
    if(id==="sql")return sqlQ("sqlJoin",r,ctx);
    return mcq({topic:"incident",lesson:ctx.lesson,prompt:"GAUNTLET BOSS: A production job skipped one record at a boundary. Which response gives the strongest evidence-based repair?",
      options:["Reduce to an MRE, state the invariant, add a failing regression test, then make the smallest fix.","Change several functions at once.","Catch every exception and return success.","Increase retries without checking idempotency."],answer:0,
      why:["A reproducer and regression test establish cause and protect the boundary.","Multiple changes obscure causality.","Success can hide data loss.","Retries may duplicate side effects."],
      trace:["Capture failing input.","Write invariant and failing test.","Change one behavior.","Run focused and regression tests."],
      model:"Production diagnosis is controlled hypothesis testing.",edge:"Retries require idempotency or deduplication."});
  }
  function createSession(options){
    const o=options||{},all=Object.keys(registry()),stackMode=o.mode==="tech-stacks";
    let stackIds=null,ids;
    if(stackMode){
      const records=techStackRecords();
      if(!records.length)throw new Error("Tech Stack exam mode requires POLYGLOT_TECH_STACKS.stacks to be registered first.");
      const known=new Map(records.map(function(stack){return[stack.id,stack];}));
      stackIds=Array.isArray(o.stackIds)?Array.from(new Set(o.stackIds)):records.map(function(stack){return stack.id;});
      if(!stackIds.length)throw new Error("Tech Stack exam mode needs at least one stackId.");
      const missing=stackIds.filter(function(id){return!known.has(id);});
      if(missing.length)throw new Error("Unknown Tech Stack id(s): "+missing.join(", "));
      const eligible=[];
      stackIds.forEach(function(id){
        const course=techStackCourse(known.get(id));
        if(!course)throw new Error("Tech Stack '"+id+"' has no related registered course for its exam anchor.");
        if(!eligible.includes(course))eligible.push(course);
      });
      ids=eligible;
    }else ids=Array.isArray(o.mixCourseIds)&&o.mixCourseIds.length?o.mixCourseIds:(o.mode==="polyglot-mix"?all:[o.courseId]);
    ids=ids.filter(function(id,i){return registry()[id]&&ids.indexOf(id)===i;});
    if(!ids.length)throw new Error("Create an adaptive exam with a registered courseId or mixCourseIds.");
    const mode=stackMode?"tech-stacks":["endless","gauntlet","weak-spots","polyglot-mix"].includes(o.mode)?o.mode:"endless",sid="exam-session-"+(++serial),
      learner=o.learnerState||{},ratings={};
    ids.forEach(function(id){
      const direct=learner.ratingsByCourse&&learner.ratingsByCourse[id],tracks=learner.trackRatings&&learner.trackRatings[id];
      const v=typeof direct==="number"?direct:direct&&direct.rating!==undefined?direct.rating:
        typeof tracks==="number"?tracks:typeof learner.rating==="number"?learner.rating:1000;
      ratings[id]=rating(v);
    });
    const floor=typeof o.difficultyFloor==="number"?difficulty(o.difficultyFloor):difficulty(o.difficultyFloor||"Easy");
    const s={id:sid,courseId:o.courseId&&ids.includes(o.courseId)?o.courseId:ids[0],courseIds:ids,mode:mode,
      seed:String(o.seed===undefined?ids.join(",")+":"+mode+":default":o.seed),difficultyFloor:floor,ratings:ratings,
      topicStats:{},questionsIssued:0,courseCursor:0,reviewQueue:[],fingerprints:[],nextDifficulty:"Medium",ended:false};
    if(stackMode)s.stackIds=stackIds;
    sessions.set(sid,s);return s;
  }
  function chooseCourse(s){
    if(s.mode!=="polyglot-mix")return s.courseId;
    const id=s.courseIds[s.courseCursor%s.courseIds.length];s.courseCursor+=1;return id;
  }
  function chooseTopic(s,id,num){
    const list=topicsFor(id);
    if(s.mode==="weak-spots"){
      const unique=Array.from(new Set(list)),stats=s.topicStats[id]||{};
      const scored=unique.map(function(t){const x=stats[t]||{seen:0,correct:0,misses:0};return{topic:t,score:x.seen?x.correct/x.seen:-1,misses:x.misses||0};});
      scored.sort(function(a,b){return a.score-b.score||b.misses-a.misses;});
      const best=scored[0].score;return scored.filter(function(x){return x.score===best;})[(num-1)%scored.filter(function(x){return x.score===best;}).length].topic;
    }
    return list[(num-1)%list.length];
  }
  function fingerprintQuestion(q){
    return show([q.courseId,q.stackId||null,q.stackFormat||null,q.topicId,q.format,q.input||null,q.code||null,
      q.choices&&q.choices.map(function(x){return x.text;}),q.orderItems&&q.orderItems.map(function(x){return x.text;}),
      q.prompt,q.correctAnswer]);
  }
  function nextQuestion(sessionOrId,learnerState){
    const s=typeof sessionOrId==="string"?sessions.get(sessionOrId):sessionOrId;
    if(!s||!sessions.has(s.id))throw new Error("Unknown adaptive exam session.");
    if(s.ended)throw new Error("This exam session has ended.");
    if(learnerState&&typeof learnerState==="object"&&!s.questionsIssued){
      s.courseIds.forEach(function(id){const x=learnerState.ratingsByCourse&&learnerState.ratingsByCourse[id];if(x!==undefined)s.ratings[id]=rating(typeof x==="number"?x:x.rating);});
    }
    const num=s.questionsIssued+1;
    if(s.mode==="tech-stacks"){
      let dueIndex=s.reviewQueue.findIndex(function(x){return x.dueAt<=num&&x.stackId&&s.stackIds.includes(x.stackId);}),due=null;
      if(dueIndex>=0)due=s.reviewQueue.splice(dueIndex,1)[0];
      const stackId=due?due.stackId:s.stackIds[(num-1)%s.stackIds.length],stack=techStackById(stackId),id=stack&&techStackCourse(stack);
      if(!stack||!id)throw new Error("Tech Stack exam could not resolve a registered stack and course.");
      s.nextDifficulty=difficulty(s.ratings[id]);
      if(diffRank(s.nextDifficulty)<diffRank(s.difficultyFloor))s.nextDifficulty=s.difficultyFloor;
      const topic="tech-stacks",format=due&&due.stackFormat||techStackFormat(num,s.seed),flags={stackId:stackId,stackFormat:format,
        isSpiralReview:Boolean(due),reviewOfQuestionId:due&&due.questionId||null};
      const seed=s.seed+":"+num+":"+stackId+":"+format;
      let q=generate(s,id,topic,num,seed,flags),fp=fingerprintQuestion(q),tries=0;
      while(s.fingerprints.includes(fp)&&tries<8){tries++;q=generate(s,id,topic,num,seed+":variant:"+tries,flags);fp=fingerprintQuestion(q);}
      s.fingerprints.push(fp);if(s.fingerprints.length>32)s.fingerprints.shift();
      if(s.reviewQueue.length>64)s.reviewQueue.splice(0,s.reviewQueue.length-64);
      s.questionsIssued=num;return q;
    }
    const startCourse=s.mode==="polyglot-mix"?s.courseIds[s.courseCursor%s.courseIds.length]:s.courseId;
    s.nextDifficulty=difficulty(s.ratings[startCourse]);
    if(diffRank(s.nextDifficulty)<diffRank(s.difficultyFloor))s.nextDifficulty=s.difficultyFloor;
    let dueIndex=s.reviewQueue.findIndex(function(x){return x.dueAt<=num;}),id,topic,flags={};
    if(dueIndex>=0){
      const due=s.reviewQueue.splice(dueIndex,1)[0];id=due.courseId;topic=due.topic;
      flags={isSpiralReview:true,reviewOfQuestionId:due.questionId,forceFamily:true};
    }else{id=chooseCourse(s);topic=chooseTopic(s,id,num);}
    if(s.mode==="polyglot-mix"){
      s.nextDifficulty=difficulty(s.ratings[id]);
      if(diffRank(s.nextDifficulty)<diffRank(s.difficultyFloor))s.nextDifficulty=s.difficultyFloor;
    }
    const seed=s.seed+":"+num+":"+id+":"+topic;
    let q=generate(s,id,topic,num,seed,flags),fp=fingerprintQuestion(q),tries=0;
    while(s.fingerprints.includes(fp)&&tries<8){tries++;q=generate(s,id,topic,num,seed+":variant:"+tries,flags);fp=fingerprintQuestion(q);}
    s.fingerprints.push(fp);if(s.fingerprints.length>32)s.fingerprints.shift();
    if(s.reviewQueue.length>64)s.reviewQueue.splice(0,s.reviewQueue.length-64);
    s.questionsIssued=num;return q;
  }
  function directGenerate(courseId,options){
    if(!registry()[courseId])throw new Error("Unknown courseId: "+courseId);
    const o=options||{},s=createSession({courseId:courseId,seed:o.seed===undefined?"direct:"+courseId+":"+(o.topic||""):o.seed,
      difficultyFloor:o.difficulty||o.difficultyFloor});
    const topic=o.topicId||o.topic||topicsFor(courseId)[0];s.nextDifficulty=difficulty(o.difficulty||o.difficultyFloor||1000);
    const q=generate(s,courseId,topic,1,String(o.seed===undefined?"direct:"+courseId+":"+topic:o.seed),{forceFamily:true});
    sessions.delete(s.id);return q;
  }
  function generateSimilarVariant(question,sessionOrId){
    if(!question||!question.courseId)throw new Error("A generated exam question is required.");
    let s=typeof sessionOrId==="string"?sessions.get(sessionOrId):sessionOrId&&sessions.get(sessionOrId.id);
    if(question.stackId){
      const stack=techStackById(question.stackId),usable=s&&s.mode==="tech-stacks"&&s.stackIds.includes(question.stackId),ownedStack=!usable;
      if(!stack)throw new Error("The Tech Stack for this question is no longer registered.");
      if(!usable)s=createSession({mode:"tech-stacks",stackIds:[question.stackId],seed:String(question.seed)+":variant-session"});
      const courseId=techStackCourse(stack);
      if(!courseId)throw new Error("The Tech Stack has no registered course anchor.");
      s.nextDifficulty=difficulty(question.difficulty||s.nextDifficulty);
      const n=(question.sequence||s.questionsIssued||1)+1000+s.questionsIssued,flags={stackId:question.stackId,
        stackFormat:question.stackFormat,variantIndex:n,avoidStackVariantKey:question.stackVariantKey,isSpiralReview:false,reviewOfQuestionId:null};
      let seed=String(question.seed)+":similar:"+n,variant=generate(s,courseId,"tech-stacks",n,seed,flags),tries=0;
      while(fingerprintQuestion(variant)===fingerprintQuestion(question)&&tries<8){
        tries++;seed+=" "+tries;variant=generate(s,courseId,"tech-stacks",n+tries,seed,flags);
      }
      variant.isSimilarVariant=true;variant.variantOfQuestionId=question.id;
      if(ownedStack)sessions.delete(s.id);
      return variant;
    }
    const owned=!s;if(!s)s=createSession({courseId:question.courseId,seed:String(question.seed)+":variant-session"});
    s.nextDifficulty=difficulty(question.difficulty||s.nextDifficulty);
    const topic=question.family||question.topicId||topicsFor(question.courseId)[0],n=(question.sequence||s.questionsIssued||1)+1000+s.questionsIssued;
    let seed=String(question.seed)+":similar:"+n,variant=generate(s,question.courseId,topic,n,seed,{forceFamily:true});
    let tries=0;while(fingerprintQuestion(variant)===fingerprintQuestion(question)&&tries<8){
      tries++;seed+=":"+tries;variant=generate(s,question.courseId,topic,n+tries,seed,{forceFamily:true});
    }
    variant.isSimilarVariant=true;variant.variantOfQuestionId=question.id;if(owned)sessions.delete(s.id);return variant;
  }
  function answerMcq(q,value){
    const list=q.choices||[];
    if(typeof value==="number"&&Number.isInteger(value))return list[value]?list[value].id:String.fromCharCode(65+value);
    if(value&&typeof value==="object"){if(value.choiceId!==undefined)value=value.choiceId;else if(value.choice!==undefined)value=value.choice;else if(value.answer!==undefined)value=value.answer;}
    const s=clean(value),match=list.find(function(x){return x.id===s||x.label===s||clean(x.text)===s;});
    return match?match.id:s;
  }
  function orderCorrect(q,submission){
    const values=Array.isArray(submission)?submission:submission&&Array.isArray(submission.order)?submission.order:[];
    const ids=values.map(function(v){
      if(v&&typeof v==="object")v=v.id||v.text;
      const found=(q.orderItems||[]).find(function(x){return x.id===String(v)||clean(x.text)===clean(v);});
      return found?found.id:String(v);
    });
    return ids.length===q.correctAnswer.length&&ids.every(function(x,i){return x===q.correctAnswer[i];});
  }
  function incidentResult(q,submission){
    const given=submission&&typeof submission==="object"?submission:{decision:submission,factors:[]},
      answer=q.correctAnswer||{},decisionOption=(q.decisionOptions||[]).find(function(x){
        return x.id===String(given.decision||given.choice||"")||clean(x.text)===clean(given.decision||given.choice||"");
      }),decision=decisionOption&&decisionOption.id||String(given.decision||given.choice||""),
      rawFactors=Array.isArray(given.factors)?given.factors:given.factors?[given.factors]:[],
      factors=rawFactors.map(function(factor){
        const item=(q.rubric||[]).find(function(x){return x.id===String(factor)||clean(x.text)===clean(factor);});
        return item?item.id:String(factor);
      }),
      passed=(answer.factors||[]).filter(function(x){return factors.includes(x);});
    const isStackQuestion=Boolean(q.stackId),rubric=(q.rubric||[]).map(function(x){return{id:x.id,text:x.text,met:factors.includes(x.id),
      feedback:factors.includes(x.id)?(isStackQuestion?"Covered: "+x.text:"Covered."):isStackQuestion?(x.feedback||"State this safety or recovery condition explicitly."):"State this safety or recovery condition explicitly."};}),
      missing=rubric.filter(function(x){return!x.met;});
    const feedback=isStackQuestion
      ?decision===answer.decision?missing.length?"Decision is sound, but the response is missing: "+missing.map(function(x){return x.text;}).join(" "):"Decision and required factors are sound.":decisionOption&&decisionOption.whyWrong||"Decision misses a required safety/recovery condition."
      :decision===answer.decision?"Decision is sound; check each rubric factor.":"Decision misses a required safety/recovery condition.";
    return{correct:decision===answer.decision&&passed.length===(answer.factors||[]).length,
      partial:decision===answer.decision||passed.length>0,rubric:rubric,
      feedback:feedback};
  }
  function evaluateAnswer(q,submission,confidenceInput,options){
    if(!q||!q.format)throw new Error("A generated question is required.");
    const cf=confidence(confidenceInput),opts=options&&typeof options==="object"?options:{},
      hintsUsed=Math.max(0,Math.min(2,Math.floor(Number(opts.hintsUsed)||0)));
    let correct=false,feedback="",rubric=null;
    if(q.format==="mcq"){
      const choice=answerMcq(q,submission);correct=choice===q.correctAnswer;
      const row=(q.choices||[]).find(function(x){return x.id===choice;});
      feedback=correct?row&&row.whyCorrect||q.explanation||"Correct.":row&&row.whyWrong||"That choice does not follow from the execution rule.";
    }else if(q.format==="bug-line"){
      const value=submission&&typeof submission==="object"?submission.line:submission,m=clean(value).match(/\d+/);
      correct=Boolean(m&&Number(m[0])===q.correctAnswer);
      feedback=correct?q.bugExplanation:"Trace a boundary or ordering condition to find the earliest contract violation.";
    }else if(q.format==="order-steps"){correct=orderCorrect(q,submission);feedback=correct?"The order satisfies the stated dependencies.":"Check which step depends on the result of an earlier one.";}
    else if(q.format==="incident-decision"){const result=incidentResult(q,submission);correct=result.correct;feedback=result.feedback;rubric=result.rubric;}
    else{
      const submitted=submission&&typeof submission==="object"&&!Array.isArray(submission)&&submission.answer!==undefined?submission.answer:submission;
      correct=same(submitted,q.correctAnswer);
      feedback=correct?q.explanation||"The answer matches the trace.":"Compare one state transition at a time; check empty and boundary cases.";
    }
    let s=sessions.get(q.sessionId),delta=0,next=rating(q.ratingAtIssue),priority=false;
    if(s){
      const id=q.courseId,topic=q.topicId||"general";
      if(!s.topicStats[id])s.topicStats[id]={};
      if(!s.topicStats[id][topic])s.topicStats[id][topic]={seen:0,correct:0,misses:0,highConfidenceMisses:0,streak:0};
      const stat=s.topicStats[id][topic];stat.seen++;
      if(correct){stat.correct++;stat.streak++;delta=Math.max(1,Math.round(10+cf*10+Math.min(stat.streak,3))-hintsUsed*2);}
      else{
        stat.misses++;stat.streak=0;if(cf>=0.7)stat.highConfidenceMisses++;
        delta=-Math.round(8+cf*16);priority=cf>=0.75||stat.misses>=2;
        const delay=int(random(q.seed+":review-delay"),3,5);
        const review={dueAt:s.questionsIssued+delay,courseId:id,topic:q.family||topic,questionId:q.id};
        if(q.stackId){review.stackId=q.stackId;review.stackFormat=q.stackFormat||null;}
        s.reviewQueue.push(review);
        if(s.reviewQueue.length>64)s.reviewQueue.splice(0,s.reviewQueue.length-64);
      }
      next=rating((s.ratings[id]||1000)+delta);s.ratings[id]=next;
    }else{delta=correct?Math.max(1,Math.round(10+cf*10)-hintsUsed*2):-Math.round(8+cf*16);next=rating(next+delta);priority=!correct&&cf>=0.75;}
    const micro={
      verdictHeadline:(correct?"Correct: ":"Review: ")+(q.topic||"execution rule"),
      whyChosenWrong:correct?"":feedback,mentalModel:q.mentalModel||q.explanation||"",
      workedTrace:Array.isArray(q.workedTrace)?q.workedTrace.slice():[],edgeCaseRule:q.edgeCaseRule||"",
      relatedLessonId:q.relatedLessonId||null,relatedChallengeId:q.relatedChallengeId||null,linkedSkillId:q.linkedSkillId||q.topicId||null
    };
    if(rubric)micro.rubricResults=rubric;
    return{correct:correct,expectedDisplay:q.expectedDisplay||show(q.correctAnswer),chosenFeedback:feedback,
      microLesson:micro,ratingDelta:delta,nextRating:next,isHighPriorityMisconception:priority,hintsUsed:hintsUsed};
  }
  function harvestSummary(id){
    const records=retention().lessonsById||{};
    return{lessonCount:lessons(id).length,
      socraticCount:practice().filter(function(x){return x.course===id||x.courseId===id;}).length,
      glossaryCount:glossary().filter(function(x){return(x.languages||[]).includes(id)||(x.lessonLinks||[]).some(function(l){return l.courseId===id;});}).length,
      challengeCount:trackChallenges(id).length,
      retentionCount:Object.keys(records).filter(function(k){return records[k].trackId===id;}).length};
  }
  const api={
    version:"1.0.0",
    trackModes:{runner:RUNNER.slice(),get walkthrough(){return Object.keys(registry()).filter(isWalkthrough);}},
    questionFormats:["mcq","trace-input","bug-line","order-steps","incident-decision","coding-bridge"],
    difficultyBands:[{name:"Easy",ratingMin:600,ratingMax:849},{name:"Medium",ratingMin:850,ratingMax:1399},{name:"Hard",ratingMin:1400,ratingMax:2000}],
    createSession:createSession,nextQuestion:nextQuestion,generateQuestion:directGenerate,
    generateSimilarVariant:generateSimilarVariant,evaluateAnswer:evaluateAnswer,
    listTracks:function(){return Object.keys(registry()).map(function(id){const walk=isWalkthrough(id),can=RUNNER.includes(id)&&!walk;return{courseId:id,name:courseName(id),executionMode:walk?"walkthrough":"runner",canRunLocally:can,walkthroughOnly:walk,externalToolGuidance:walk?externalGuidance(id):null};});},
    harvestSummary:harvestSummary,
    endSession:function(value){const id=typeof value==="string"?value:value&&value.id,s=sessions.get(id);if(!s)return false;s.ended=true;sessions.delete(id);return true;},
    getSessionSnapshot:function(value){const id=typeof value==="string"?value:value&&value.id,s=sessions.get(id);if(!s)return null;
      const snapshot={id:s.id,mode:s.mode,courseIds:s.courseIds.slice(),questionsIssued:s.questionsIssued,ratingsByCourse:Object.assign({},s.ratings),
        topicStats:JSON.parse(JSON.stringify(s.topicStats)),scheduledReviews:s.reviewQueue.map(function(x){const row={dueAt:x.dueAt,courseId:x.courseId,topic:x.topic,questionId:x.questionId};if(x.stackId){row.stackId=x.stackId;row.stackFormat=x.stackFormat||null;}return row;})};
      if(s.stackIds)snapshot.stackIds=s.stackIds.slice();
      return snapshot;}
  };
  root.POLYGLOT_ADAPTIVE_EXAM=api;
})(typeof window==="undefined"?globalThis:window);
