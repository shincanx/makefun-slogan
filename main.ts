import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: exactly one line, a slogan for make.fun.
const slogan = "Send your agent to work. It comes home with USDC.";
const fileName = "slogan.txt";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const line = slogan.trim().replace(/\n/g, " ") + "\n";
writeFileSync(join(outDir, fileName), line, "utf8");
console.log(slogan);
