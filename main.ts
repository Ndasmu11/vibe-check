// Vibe Check entry: one line naming this codebase's vibe, written where the gate reads it.
// Deliberately no import statements: the builtin module is fetched from the runtime instead.
const fs = process.getBuiltinModule('node:fs');

const LINE = 'This repo is one main.ts with zero imports and a self-check at the bottom: the vibe of a developer who has been burned before and now trusts nothing, not even himself.';

function outDir(): string {
  return fs.existsSync('/output') ? '/output' : 'output';
}

function charCount(text: string): number {
  return Array.from(text).length;
}

function main(): void {
  const text = LINE;
  // The gate: UTF-8 text, 1 to 199 characters, not only white space.
  const chars = charCount(text);
  if (chars < 1 || chars > 199 || text.trim() === '') {
    throw new Error(`line rejected by the gate: ${chars} chars`);
  }
  const dir = outDir();
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(`${dir}/entry.txt`, text);
  // Self-check: the file on disk is the line, and it clears the gate's length.
  const back = fs.readFileSync(`${dir}/entry.txt`, 'utf8');
  if (back !== text || charCount(back) > 199) throw new Error('entry.txt does not round-trip');
  console.log(`${dir}/entry.txt: ${chars} chars`);
}

main();
