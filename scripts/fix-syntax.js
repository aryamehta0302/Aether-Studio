const fs = require('fs');
const path = require('path');

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  // The files currently have:
  // { children: ReactNode; <{}> }
  // We need to restore it to:
  // { children: ReactNode; params: Promise<{ someId: string }> }

  // Or maybe they look like:
  // params: Promise<{ someId: string }> if it partially worked?
  // From the error: { children: ReactNode; <{}> }
  
  // Let's just fix it by looking at the filename or path to infer the param name.
  // Example path: .../analytics/[dashboardId]/layout.tsx -> dashboardId
  const match = filePath.match(/\[([^\]]+)\]/);
  if (!match) return;
  const paramName = match[1];

  // Fix the broken typing
  // If it has `<{}>` we replace it with `params: Promise<{ paramName: string }>`
  const brokenRegex1 = /(children:\s*ReactNode;\s*)<\{\}>/g;
  if (content.match(brokenRegex1)) {
    content = content.replace(brokenRegex1, `$1params: Promise<{ ${paramName}: string }>`);
    changed = true;
  }

  const brokenRegex2 = /(children:\s*ReactNode;\s*)(?:\$1)?Promise<\{\}>/g;
  if (content.match(brokenRegex2)) {
    content = content.replace(brokenRegex2, `$1params: Promise<{ ${paramName}: string }>`);
    changed = true;
  }
  
  const brokenRegex3 = /\{ children: ReactNode; \S*Promise<\{\S*\}> \}/g;
  if (content.match(brokenRegex3)) {
    content = content.replace(brokenRegex3, `{ children: ReactNode; params: Promise<{ ${paramName}: string }> }`);
    changed = true;
  }
  
  // Also we had:
  //  params;
  //  const dashboard = await dashboardRepository.findById(dashboardId);
  // because: `const { reviewId } = await params;` became `await params;`
  // Wait, let's check what happened to the destructure line.
  // In the file content shown: `   params;` (line 11).
  // It originally was `const { dashboardId } = params;`
  // It got replaced with `await params;` or just `params;` maybe?
  // Let's replace `^\s*params;\s*$` or `^\s*await params;\s*$` with `const { ${paramName} } = await params;`
  
  const destructureRegex = /^\s*(?:await\s+)?params;\s*$/m;
  if (content.match(destructureRegex)) {
    content = content.replace(destructureRegex, `  const { ${paramName} } = await params;`);
    changed = true;
  }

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
