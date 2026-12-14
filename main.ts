// A one-pound coin, a chain of supermarket trolleys, and twenty minutes
// of unintended diplomacy. This entry for the make.fun late-excuse bounty
// turns a tiny errand into a hostage negotiation nobody asked for.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const THE_EXCUSE =
  "Sorry I'm late: at 8:03 I returned one trolley for £1, then spent 20 minutes freeing the 11 trolleys chained behind it like a hostage negotiator.";

// Bounty gate: a single sentence somewhere between one and 160 characters.
const CEILING = 160;

function refuse(reason: string): never {
  throw new Error(`gate check failed — ${reason}`);
}

function inspectGate(text: string): void {
  const size = [...text].length;
  if (size < 1 || size > CEILING) {
    refuse(`entry is ${size} characters, outside 1-${CEILING}`);
  }
  const stops = text.match(/[.!?]/g) ?? [];
  if (stops.length !== 1 || !/[.!?]$/.test(text.trim())) {
    refuse(`expected exactly one sentence, found ${stops.length} terminator(s)`);
  }
}

// Prefer the harness mount at /output; when it is absent or read-only,
// drop the file beside the script instead so local runs still succeed.
function deliver(text: string): string {
  const destinations = ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")];
  let lastProblem: unknown = null;
  for (const target of destinations) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, text + "\n", "utf8");
      return target;
    } catch (problem) {
      lastProblem = problem;
    }
  }
  throw lastProblem instanceof Error ? lastProblem : new Error("could not write entry.txt anywhere");
}

inspectGate(THE_EXCUSE);
const writtenTo = deliver(THE_EXCUSE);
console.log(THE_EXCUSE);
console.error(`(${[...THE_EXCUSE].length}/${CEILING} characters, written to ${writtenTo})`);
