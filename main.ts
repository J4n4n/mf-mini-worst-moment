// Confess your worst moment — then live with it in the open.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const CHARACTER_LIMIT = 200;

function die(message: string): never {
  console.error(message);
  process.exit(1);
}

function readConfession(): string {
  const bot = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const output = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const original = join(bot, "entry.txt");
  const staged = join(output, "entry.txt");

  mkdirSync(output, { recursive: true });
  copyFileSync(original, staged);

  // The trailing newline belongs to the file, not to the confession itself.
  const contents = readFileSync(staged, "utf8");
  return contents.replace(/\n$/, "");
}

const confession = readConfession();

if (confession.length === 0) die("Error: entry.txt is empty.");
if (confession.length > CHARACTER_LIMIT) {
  die(`Error: entry is ${confession.length} characters, over the ${CHARACTER_LIMIT} character limit.`);
}

console.log(`Character count: ${confession.length}`);
console.log(confession);
