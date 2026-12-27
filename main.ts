// Entry: the router's excuse at the exact second a download
// dies on 99 percent. The joke is a neglect history only this
// router could recite: years of dust, a housewarming it was
// never thanked for, and a final percent withheld as payment.
// The betrayal lands in the last clause, not in an apology.
// Writes /output/entry.txt (1-180 characters, one line).
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const service = 'I carried your download to 99%';
const neglect = 'on a router you have not dusted since the housewarming';
const verdict = 'the last percent is where I finally collect my dignity';

const line = `${service} ${neglect}; ${verdict}.`;

if (line.includes('\n')) throw new Error('must be one line');
if ([...line].length < 1 || [...line].length > 180) {
  throw new Error('outside the 1-180 character gate');
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
