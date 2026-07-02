const fs = require('fs');
const files = [
  "f:/AI Playground/prototype/app/(workspace)/prompts/[promptId]/versions/page.tsx",
  "f:/AI Playground/prototype/app/(workspace)/prompts/[promptId]/variables/page.tsx",
  "f:/AI Playground/prototype/app/(workspace)/prompts/[promptId]/editor/page.tsx",
  "f:/AI Playground/prototype/app/(workspace)/playground/[sessionId]/overview/page.tsx",
  "f:/AI Playground/prototype/app/(workspace)/playground/[sessionId]/messages/page.tsx",
  "f:/AI Playground/prototype/app/(workspace)/playground/[sessionId]/executions/page.tsx",
  "f:/AI Playground/prototype/app/(workspace)/evaluations/[evaluationId]/overview/page.tsx"
];

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/params\.([a-zA-Z]+Id)/g, "(await params).$1");
  fs.writeFileSync(file, content);
}
console.log("Fixed!");
