import fs from 'fs';
import path from 'path';

const workspaceDir = path.resolve('app/(workspace)');

function walkDir(dir: string): string[] {
  let results: string[] = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      results = results.concat(walkDir(filePath));
    } else if (file === 'page.tsx') {
      results.push(filePath);
    }
  }
  return results;
}

const importLine = `import { getActiveWorkspace } from '@/core/auth/workspace-context';`;

let modifiedCount = 0;

for (const filePath of walkDir(workspaceDir)) {
  let content = fs.readFileSync(filePath, 'utf8');

  if (!content.includes("mock-workspace-id")) continue;

  // Add the import if not already present
  if (!content.includes('getActiveWorkspace')) {
    // Add after the last import line
    const lines = content.split('\n');
    let lastImportIdx = -1;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].startsWith('import ')) lastImportIdx = i;
    }
    if (lastImportIdx >= 0) {
      lines.splice(lastImportIdx + 1, 0, importLine);
      content = lines.join('\n');
    }
  }

  // Replace the mock workspace id patterns
  // Pattern 1: "  // In a real implementation this comes from session/cookies\n  const workspaceId = 'mock-workspace-id';"
  content = content.replace(
    /\s*\/\/.*(?:real implementation|mock|session|cookies).*\n\s*const workspaceId = 'mock-workspace-id';/g,
    `\n  const { workspaceId } = await getActiveWorkspace();`
  );

  // Pattern 2: "  const workspaceId = 'mock-workspace-id';"  (without comment)
  content = content.replace(
    /\s*const workspaceId = 'mock-workspace-id';/g,
    `\n  const { workspaceId } = await getActiveWorkspace();`
  );

  fs.writeFileSync(filePath, content, 'utf8');
  modifiedCount++;
  console.log(`✅ Fixed: ${filePath}`);
}

console.log(`\nDone! Modified ${modifiedCount} files.`);
