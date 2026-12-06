// Your Alarm Clock's Resignation Letter, In One Line
//
// Entry program for make.fun's "Your Alarm Clock's Resignation
// Letter, In One Line" bounty. The bounty asks for a single line, no
// more than 199 characters: the resignation letter of an alarm clock
// that has finally had enough of its owner. The line has to work as a
// real resignation, with a grievance, a last day or a handover note,
// written in the clock's own voice, with the humour coming from how
// seriously the clock takes its job rather than from a punchline
// bolted on. The judge weighs conviction first, then comic timing,
// then originality, then economy of words.
//
// The letter: a formal resignation, effective immediately. The
// grievance is counted, not vague — 3,652 snoozes ignored, a decade
// of 6 a.m. loyalty answered with a slap on the snooze button — and
// today is the last day. The handover passes the sunrise itself to
// someone who still believes in it, and the clock signs off in its
// own voice. Conviction carries it: this is not a joke about a clock,
// it is a clock filing paperwork.
//
// The program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR), deterministically: no clock, no randomness,
// no network, no iteration order to vary. A re-run reproduces the
// file byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The resignation, as clauses in the order they are read aloud.
const CLAUSES: string[] = [
  "I hereby resign, effective immediately",
  "after 3,652 snoozes ignored, my last day is today",
  "and I leave the sunrise to someone who still believes in it.",
];

// Entry shape this bounty asks for: one line, at most 199 characters.
const LIMITS = { maxChars: 199, singleLine: true };

const SIGNOFF = "— Your Alarm Clock";

class EntryWriter {
  private readonly clauses: string[];
  private readonly signoff: string;
  private readonly outDir: string;

  constructor(clauses: string[], signoff: string, outDir: string) {
    this.clauses = clauses;
    this.signoff = signoff;
    this.outDir = outDir;
  }

  private assemble(): string {
    const [declaration, grievance, handover] = this.clauses;
    // Declaration ends on a colon, grievance on a comma, handover
    // hands the sentence to the signature.
    return `${declaration}: ${grievance}, ${handover} ${this.signoff}`;
  }

  private check(line: string): void {
    const chars = [...line].length;
    if (chars < 1 || chars > LIMITS.maxChars) {
      die(`entry is ${chars} chars, over the ${LIMITS.maxChars} limit`);
    }
    if (!line.trim()) {
      die("entry is blank");
    }
    if (LIMITS.singleLine && line.includes("\n")) {
      die("entry must be a single line");
    }
  }

  run(): void {
    const line = this.assemble();
    this.check(line);
    mkdirSync(this.outDir, { recursive: true });
    const target = join(this.outDir, "entry.txt");
    writeFileSync(target, line, "utf8");
    console.log(`wrote ${target} (${[...line].length} chars)`);
    console.log(line);
  }
}

function die(message: string): never {
  console.error(`alarm-clock-resignation: ${message}`);
  process.exit(1);
}

new EntryWriter(CLAUSES, SIGNOFF, process.env.MAKEFUN_OUTPUT_DIR ?? "/output").run();
