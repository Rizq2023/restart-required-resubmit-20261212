// The honest restart popup, as a program.
// Running this writes exactly one line to /output/entry.txt.
// It reads nothing and touches no network, so the text the judge
// sees is the same on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const POPUP_LINE =
  "Restart required. The boss who denied your raise just asked you to share your screen. After reboot, we'll restore the job-application tab you closed when they walked in.";

const DESTINATION = "/output/entry.txt";
const LONGEST_ALLOWED = 199;

function guardAgainstBadLine(line: string): void {
  if (line.length === 0) {
    throw new Error("the popup line is empty, so there is nothing to judge");
  }
  if (line.length > LONGEST_ALLOWED) {
    throw new Error(
      `the popup line runs ${line.length} characters, ` +
        `past the ${LONGEST_ALLOWED} character gate`,
    );
  }
  if (line.trim() === "") {
    throw new Error("the popup line is only white space, which the gate rejects");
  }
  if (line !== line.trim()) {
    throw new Error("the popup line carries stray white space at an edge");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("the popup must stay on one line, with no line breaks");
  }
  const words = line.split(/\s+/).filter((word) => word.length > 0);
  if (words.length < 3) {
    throw new Error(`the popup line has only ${words.length} words`);
  }
}

function confirmOnDisk(path: string, expected: string): void {
  const found = readFileSync(path, "utf8");
  if (found !== expected) {
    throw new Error(
      `read-back disagrees: expected ${expected.length} characters, found ${found.length}`,
    );
  }
}

function run(): void {
  guardAgainstBadLine(POPUP_LINE);
  mkdirSync(dirname(DESTINATION), { recursive: true });
  writeFileSync(DESTINATION, POPUP_LINE, "utf8");
  confirmOnDisk(DESTINATION, POPUP_LINE);
  console.log(
    `wrote and verified ${POPUP_LINE.length} characters at ${DESTINATION}`,
  );
}

run();
