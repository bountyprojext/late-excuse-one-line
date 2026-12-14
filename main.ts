// One-line late excuse, rebuilt for the make.fun Growth board.
// The whole deliverable is a single sentence, so this file keeps the
// wording in one place and guards it before anything is emitted.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// A one-pound coin, one trolley returned, eleven more chained behind it:
// the errand that was supposed to take a minute eats twenty instead.
const excuse =
  "Sorry I'm late: at 8:03 I returned one trolley for £1, then spent 20 minutes freeing the 11 trolleys chained behind it like a hostage negotiator.";

// Gate from the bounty brief: between 1 and 160 characters, one sentence.
const CHAR_FLOOR = 1;
const CHAR_CEILING = 160;

function checkGate(text: string): void {
  const length = [...text].length;
  if (length < CHAR_FLOOR || length > CHAR_CEILING) {
    throw new Error(`entry length ${length} outside ${CHAR_FLOOR}-${CHAR_CEILING}`);
  }
  // Count sentence-ending punctuation; abbreviations are absent by design,
  // so a single terminator at the very end means exactly one sentence.
  const terminators = text.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error(`expected exactly one sentence, found ${terminators.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must stay on one line");
  }
}

// Prefer the harness mount at /output; when it is missing or read-only
// (plain local runs), drop the file under ./output next to the cwd.
function emit(text: string): string {
  const candidates = ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")];
  let lastFailure: unknown;
  for (const target of candidates) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, text + "\n", "utf8");
      return target;
    } catch (failure) {
      lastFailure = failure;
    }
  }
  throw lastFailure instanceof Error ? lastFailure : new Error("no writable output path");
}

checkGate(excuse);
const writtenTo = emit(excuse);
console.log(excuse);
console.error(`wrote ${[...excuse].length} chars to ${writtenTo}`);
