// Compiles the Riot 3 tags in tags/ into a single JS file.
const fs = require('fs');
const path = require('path');
const compiler = require('riot-compiler');

const srcDir = 'tags';
const dest = 'resources/dist/intranda_step_ocrselector/js/tags.js';

const output = fs.readdirSync(srcDir)
    .filter((f) => f.endsWith('.tag'))
    .sort()
    .map((f) => compiler.compile(fs.readFileSync(path.join(srcDir, f), 'utf8'), { compact: true, expr: true }))
    .join('\n');

fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.writeFileSync(dest, output);
console.log('File ' + dest + ' created.');
