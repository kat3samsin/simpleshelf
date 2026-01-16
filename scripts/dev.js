const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const srcDir = path.join(__dirname, '..', 'src');
const distDir = path.join(__dirname, '..', 'dist');

// Ensure dist directory exists
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Copy CSS initially and watch for changes
function copyCSS() {
  const css = fs.readFileSync(path.join(srcDir, 'styles', 'shelf.css'), 'utf8');
  fs.writeFileSync(path.join(distDir, 'simpleshelf.css'), css);
  console.log('  CSS copied');
}

copyCSS();

// Watch CSS file
fs.watch(path.join(srcDir, 'styles', 'shelf.css'), () => {
  copyCSS();
});

// Start esbuild with watch and serve
async function startDev() {
  const ctx = await esbuild.context({
    entryPoints: ['src/index.ts'],
    bundle: true,
    format: 'iife',
    globalName: 'SimpleShelf',
    outfile: 'dist/simpleshelf.js',
    sourcemap: true,
  });

  await ctx.watch();
  console.log('  Watching for changes...');

  const { host, port } = await ctx.serve({
    servedir: '.',
    port: 3000,
  });

  console.log(`\n  Dev server running at http://localhost:${port}/example/`);
  console.log('  Press Ctrl+C to stop\n');
}

startDev().catch(console.error);
