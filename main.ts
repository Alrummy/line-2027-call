const fs = require('node:fs');
const path = require('node:path');

// A crypto-future punchline: the AI owns the old stores of value and charges rent.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), 'By 2027 Bitcoin will be boring, gold will be a meme, and the AI will own both — and charge rent in sats.\n', 'utf8');
