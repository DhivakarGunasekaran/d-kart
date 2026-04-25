const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

const replacements = [
  { search: /text-white/g, replace: 'text-surface-900' },
  { search: /bg-surface-800\/50/g, replace: 'bg-white' },
  { search: /bg-surface-800/g, replace: 'bg-white' },
  { search: /bg-surface-900/g, replace: 'bg-surface-50' },
  { search: /text-surface-400/g, replace: 'text-surface-500' },
  { search: /text-surface-200/g, replace: 'text-surface-600' },
  { search: /border-white\/10/g, replace: 'border-surface-200' },
  { search: /border-white\/5/g, replace: 'border-surface-100' },
  { search: /border-surface-700/g, replace: 'border-surface-200' },
];

function processDirectory(dir) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let modified = false;

      for (const req of replacements) {
        if (req.search.test(content)) {
          content = content.replace(req.search, req.replace);
          modified = true;
        }
      }

      if (modified) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated: ${fullPath}`);
      }
    }
  }
}

processDirectory(srcDir);
console.log('Refactoring complete.');
