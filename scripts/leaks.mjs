import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const dist = resolve(import.meta.dirname, "../dist");
const tokens = [process.env.PROJECTS_TOKEN, process.env.VITE_PROJECTS_TOKEN].filter(Boolean);

for (const file of readdirSync(dist, { recursive: true, withFileTypes: true })) {
  if (!file.isFile()) continue;
  const text = readFileSync(join(file.parentPath, file.name), "latin1");
  if (/github_pat_\w{20}/.test(text) || tokens.some((t) => text.includes(t))) throw new Error(`build token found in ${file.name}`);
}
console.log("no build token in dist");
