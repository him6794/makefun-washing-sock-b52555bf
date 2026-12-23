// Entry for make.fun's u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf.
// Washing machine's first-person excuse for eating one sock (<=160 chars).
// Second pass: sharpened into a petty "storage rent" grudge naming the left
// argyle sock, rubber seal, Extra Spin cycle, and unemptied chapstick pockets.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const LINE =
  'I wedged your left argyle sock behind the rubber seal on Extra Spin; call it storage rent until you check the pockets for chapstick.';

if (LINE.trim().length < 1 || LINE.length > 160 || /[\r\n]/.test(LINE)) {
  throw new Error(`invalid line length=${LINE.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
