import {readFileSync} from "node:fs";
import {pathToFileURL} from "node:url";

export function run(input) {
  const skus = new Set([...Object.keys(input.expected), ...Object.keys(input.counted)]);
  return Object.fromEntries([...skus].sort().map(sku => [sku, (input.counted[sku] ?? 0) - (input.expected[sku] ?? 0)]).filter(([, delta]) => delta !== 0));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 3) throw new Error("Usage: node index.mjs INPUT.json");
    const input = JSON.parse(readFileSync(process.argv[2], "utf8"));
    console.log(JSON.stringify(run(input), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
