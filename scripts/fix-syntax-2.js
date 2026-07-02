const fs = require('fs');
const path = require('path');

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  const match = filePath.match(/\[([^\]]+)\]/);
  if (!match) return;
  const paramName = match[1];

  // For { params }: { <{}> }
  const brokenRegex4 = /(\{\s*params\s*\}\s*:\s*\{\s*)<\{\}>(\s*\})/g;
  if (content.match(brokenRegex4)) {
    content = content.replace(brokenRegex4, `$1params: Promise<{ ${paramName}: string }>$2`);
    changed = true;
  }

  // Handle destructuring inside the function where it is accessed as params.id
  // e.g. await conversationRepository.findById(params.conversationId); -> await conversationRepository.findById((await params).conversationId);
  // Actually, since this is an async function, we can just add `const { conversationId } = await params;` and replace params.conversationId.
  // Wait, the Next.js 15+ way is: `const { id } = await params;` then use `id`.
  
  if (changed) {
    fs.writeFileSync(filePath, content);
    console.log('Fixed syntax:', filePath);
  }
}

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('layout.tsx') || fullPath.endsWith('page.tsx')) {
      fixFile(fullPath);
    }
  }
}

processDir('f:/AI Playground/Prototype/app');
