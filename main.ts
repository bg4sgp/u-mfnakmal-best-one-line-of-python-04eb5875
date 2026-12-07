import { mkdirSync, writeFileSync } from "node:fs";

// One line of Python that finds every duplicated line on stdin:
// the `sort | uniq -d` of Python, in a single expression.
// 109 characters: well inside the gate's 1–500 character window.
const LINE =
  "print(*[l for l,c in __import__('collections').Counter(open(0).read().splitlines()).items() if c>1],sep='\\n')\n";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LINE, "utf8");
