const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const srcDir = path.join(__dirname, '..', 'src');
const distDir = path.join(__dirname, '..', 'dist');

// Ensure dist directory exists
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Copy CSS
const css = fs.readFileSync(path.join(srcDir, 'styles', 'shelf.css'), 'utf8');
fs.writeFileSync(path.join(distDir, 'simpleshelf.css'), css);

// Build ESM with esbuild
execSync('npx esbuild src/index.ts --bundle --format=esm --outfile=dist/simpleshelf.esm.js', {
  cwd: path.join(__dirname, '..'),
  stdio: 'inherit'
});

// Build UMD/IIFE with esbuild
execSync('npx esbuild src/index.ts --bundle --format=iife --global-name=SimpleShelf --outfile=dist/simpleshelf.js', {
  cwd: path.join(__dirname, '..'),
  stdio: 'inherit'
});

// Generate TypeScript declarations
execSync('npx tsc --emitDeclarationOnly', {
  cwd: path.join(__dirname, '..'),
  stdio: 'inherit'
});

console.log('\nBuild complete!');
console.log('  - dist/simpleshelf.css');
console.log('  - dist/simpleshelf.js (UMD/IIFE)');
console.log('  - dist/simpleshelf.esm.js (ESM)');
console.log('  - dist/index.d.ts (TypeScript)');
