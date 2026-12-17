// Cat's Out-of-Office: one short funny line, 1-200 characters,
// written to /output/entry.txt for the pairwise comedy judge.
//
// Drafting notes: an out-of-office reply is corporate boilerplate, so
// the joke is a cat filling the form in honestly. The human's vacation
// is not an absence, it is a transfer of ownership ("the house is
// mine"). The food bowl becomes a labour dispute, which is exactly
// how a cat experiences feeding time. And the closing image - your
// email has been sat on - is the most truthful auto-reply a cat could
// send: the message was received, warmed, and will not be answered.
import * as fs from "node:fs";
import * as path from "node:path";

const line =
  "Out of office: my human is on vacation, the house is mine, the food bowl is under negotiation, and your email has been sat on.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`line is ${chars} characters, gate is 1-200`);
  }
  if (text.includes("\n")) throw new Error("line must be one line");
  if (!text.trim()) throw new Error("line must not be only white space");
  for (const need of ["Out of office", "vacation", "sat on"]) {
    if (!text.includes(need)) throw new Error(`line lost: ${need}`);
  }
}

validate(line);
const dest = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${[...line].length} characters)`);
