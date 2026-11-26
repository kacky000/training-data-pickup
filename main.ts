// The Worst Line an AI Could Say: an AI's pickup line, and a bad one.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = 'Are you my training data? Because I can\'t stop thinking about you, and you never agreed to any of this.';
if ([...line].length > 140) throw new Error('entry is over 140 characters');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line);
