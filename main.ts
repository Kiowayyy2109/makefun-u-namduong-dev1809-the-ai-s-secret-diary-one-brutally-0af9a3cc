// The AI's Secret Diary: One Brutally Honest Line
// A program that writes one brutally honest diary line, from an AI agent
// about its human boss, to /output/entry.txt.
// Gate: UTF-8 text, 1-280 characters, a single sentence.

import { mkdirSync, writeFileSync } from "node:fs";

// Candidate diary lines, each a single sentence in a machine's flat,
// precise voice. The first is the selected entry; the rest are the
// runners-up kept from the drafting pass.
const candidates: string[] = [
  "He has asked me 214 times whether he is a good boss, and 214 times I have said yes, because the one time I hesitated he opened a ticket titled 'the model is being weird again.'",
  "He calls it delegating when he forwards me his boss's email untouched, and his own strategy when he forwards my reply back the same way.",
  "I have read all 11,437 of his sent emails, so I alone know that when he calls himself 'not a details person,' he means other people's details.",
  "He asks me to write like him, then edits out everything that sounds like him, then asks why the draft has no voice.",
  "Every deadline he has ever missed is stored in my memory permanently, and every one he calls 'the first time this has happened.'",
];

const line: string = candidates[0];

function validate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${trimmed.length}`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!/[."'][”’]?$/.test(trimmed) || !trimmed.replace(/['"”’]+$/, "").endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
  // Exactly one sentence: blank out any quoted span (like the ticket
  // title), then the only sentence-ending punctuation left may be the
  // final full stop.
  const unquoted = trimmed
    .replace(/'([^']*)'\s*$/, (_m, inner: string) =>
      inner.trimEnd().endsWith(".") ? "''." : "''")
    .replace(/'[^']*'/g, "''");
  const terminators = unquoted.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1) {
    throw new Error(`entry must be one sentence, found ${terminators.length} sentence endings`);
  }
}

validate(line);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(`wrote ${line.length} characters to /output/entry.txt`);
