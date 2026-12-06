// One Line, One Excuse — entry for the make.fun bounty
// "One Line, One Excuse"
// (u-gendhis-one-line-one-excuse-cf344000)
//
// The program writes exactly one original excuse, one sentence long,
// to $MAKEFUN_OUTPUT_DIR/entry.txt. The sealed gate accepts UTF-8
// text of 1 to 200 characters that is not only white space, and the
// judge reads it as a single funny, believable excuse for a game
// studio delaying its biggest game yet again, so the program
// validates the line against every one of those conditions before
// it writes anything: length inside the gate, no leading or trailing
// white space, no line breaks, and exactly one sentence (a single
// terminal full stop, no other sentence-ending punctuation inside).
//
// The excuse itself: the studio's composer wrote a soundtrack so
// beautiful that the game's own enemies stopped fighting to listen
// to it. The setup sounds like a proud studio announcement — the
// music is genuinely great — and the punchline turns that pride
// into the delay: the game cannot ship because nobody inside it
// will fight anymore. It avoids the stock reasons (more polish,
// more bugs, a difficult year) and instead pushes one absurd step
// further, in the voice of a studio statement quietly falling apart.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const EXCUSE =
  "We delayed the game again because our composer wrote a soundtrack so beautiful the enemies stopped fighting to listen to it.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Validate one candidate line against every condition the gate and
// the judge's brief care about, and throw on the first violation so
// a bad line can never be written. Kept apart from main() so the
// checks are testable on their own and run identically for any line,
// not just the constant below.
function checkLine(line: string): void {
  // The gate counts characters, not bytes, and refuses whitespace-only
  // text, so validate exactly those conditions here.
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `Excuse is ${line.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Excuse must not be only white space.");
  }
  // A leading or trailing space is not caught by the whitespace-only
  // check above, yet it would still be written to the entry file: the
  // gate counts it toward the character cap and the judge reads it as
  // part of the line. Reject it here so a stray space can never slip
  // into the submitted text.
  if (line !== line.trim()) {
    throw new Error(
      "Excuse must not start or end with white space: leading or trailing spaces would be counted by the gate and shown to the judge.",
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Excuse must be a single line.");
  }
  // No control characters, tabs, or doubled spaces: a tab or a double
  // space would survive the gate's character count yet read to the
  // judge as a formatting slip inside a studio statement.
  if (/[\u0000-\u001f\u007f\t]/.test(line)) {
    throw new Error(
      "Excuse must not contain control characters or tabs.",
    );
  }
  if (line.includes("  ")) {
    throw new Error("Excuse must not contain doubled spaces.");
  }
  // One sentence: exactly one terminal full stop, at the end, and no
  // other sentence-ending mark anywhere in the line.
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !line.endsWith(".")) {
    throw new Error(
      "Excuse must be exactly one sentence: a single terminal full stop and no other sentence-ending punctuation.",
    );
  }
}

async function main(): Promise<void> {
  checkLine(EXCUSE);

  // The grader mounts the repository read-only and runs the program
  // from another working directory, so resolve the output through the
  // environment variable the harness provides, never through a path
  // under the repository root.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, EXCUSE, "utf8");

  // Read the file back and confirm it holds exactly the validated
  // line: a write that silently truncated or re-encoded the text
  // must fail loudly instead of reaching the judge.
  const written = await readFile(outputPath, "utf8");
  if (written !== EXCUSE) {
    throw new Error("Written entry differs from the validated excuse.");
  }
  console.log(`Wrote ${EXCUSE.length} characters to ${outputPath}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
