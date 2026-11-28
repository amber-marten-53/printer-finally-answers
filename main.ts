import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = "PAPER JAM? You loaded me crooked, hit print 40 times, then thumped me. My official response is attached: three copies, all blank. I file my complaints in triplicate.";

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
