// The Funniest One-Line Excuse for Being Late
//
// A shortcut is supposed to buy time; this one spends it. The
// narrator cuts through the park to arrive early, meets a lost
// tour group, and — instead of pointing them the right way and
// leaving — gets "adopted" by them. That verb is the reversal:
// the people who needed help acquire a helper, and the helper
// acquires an obligation he never applied for. By the end he
// has not merely been delayed, he has been promoted: "somehow
// became the guide." The lateness is no longer an accident to
// excuse but a job he was conscripted into, which is why the
// excuse needs no apology and no villain.
//
// The scene is deliberately human and social rather than the
// object-or-animal absurdity most late excuses reach for, and
// it avoids the generic templates the brief warns against
// (traffic, alarm clock, cat). It is also specific enough to
// picture — a park, a lost group, a stranger suddenly holding
// the flag — while "somehow" admits, in one word, that even
// the narrator cannot reconstruct how it happened. That small
// confession is what makes it feel human instead of invented.
//
// Drafted from ten candidates (see candidates.md) with the Lu
// Xun, Zhang Xuefeng, Feynman and Trump perspective skills
// plus meme_lookup collision checks (迟到 / 闹钟 / 导游 /
// 旅游团 all NO_HIT; no meme term is used). Revised twice:
// v1 (111 chars) ended on the flatter obligation to "finish
// the tour"; v2 (87) cut filler but thinned the scene. The
// final 99-character line restores the full shortcut and
// lands the reversal on "became the guide" — a promotion,
// not a delay. Pure ASCII, so chars and bytes coincide,
// which also helps the fewer-bytes exact-tie break.
//
// This program does exactly one job: put that sentence, byte
// for byte, at $MAKEFUN_OUTPUT_DIR/entry.txt (falling back
// to /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I took a shortcut through the park, got adopted by a lost tour group, and somehow became the guide.";

// Gate from the official kit: UTF-8 text, 1 to 120 characters,
// exactly one line, not only whitespace.
const SHORTEST = 1;
const LONGEST = 120;

// Tidy before judging: fold CRLF/CR to LF and squeeze whitespace
// runs. The constant is already tidy, so normalization must be a
// no-op — if a later edit smuggles in a stray newline or double
// space, refuse to silently "fix" it and fail loudly instead,
// keeping checked == written.
const tidied = ENTRY.replace(/\r\n?/g, "\n").replace(/\s+/g, " ").trim();
if (tidied !== ENTRY) {
  throw new Error("entry constant is not in tidied form; edit it, do not patch it at runtime");
}

// Count code points by spreading the string, not UTF-16 units
// or bytes.
const charCount = [...tidied].length;
if (charCount < SHORTEST || charCount > LONGEST) {
  throw new Error(`entry is ${charCount} characters, gate allows ${SHORTEST}-${LONGEST}`);
}
if (tidied.trim().length === 0 || /[\r\n]/.test(tidied)) {
  throw new Error("entry must be a single non-blank line");
}

// Pin the exact polished size: 99 chars / 99 bytes. Any future
// edit must be deliberate, not accidental drift.
const EXPECTED_CHARS = 99;
const EXPECTED_BYTES = 99;
if (charCount !== EXPECTED_CHARS || Buffer.byteLength(tidied, "utf8") !== EXPECTED_BYTES) {
  throw new Error(
    `entry is ${charCount} chars / ${Buffer.byteLength(tidied, "utf8")} bytes, expected ${EXPECTED_CHARS} / ${EXPECTED_BYTES}`,
  );
}

// Write only to the output directory, never into the repository,
// so the program runs unchanged from a read-only mount.
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const targetPath = join(targetDir, "entry.txt");
writeFileSync(targetPath, tidied, "utf8");

// Verify after write: read back and compare raw bytes exactly.
// The decoded text must match, the byte length must match, and
// there must be no trailing newline — the entry is one line,
// not a file that happens to contain one.
const onDisk = readFileSync(targetPath);
const expected = Buffer.from(tidied, "utf8");
if (!onDisk.equals(expected)) {
  throw new Error("read-back mismatch: entry.txt is not the entry byte for byte");
}
if (onDisk.length > 0 && onDisk[onDisk.length - 1] === 0x0a) {
  throw new Error("entry.txt must not end with a newline");
}

console.log(`entry.txt written: ${charCount} chars, ${expected.length} bytes -> ${targetPath}`);
