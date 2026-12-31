import { execFileSync } from "node:child_process";
import { existsSync, lstatSync, mkdirSync, readFileSync, rmSync, symlinkSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const list = JSON.parse(readFileSync(join(root, "projects.json"), "utf8"));
const remote = process.env.PROJECTS_REMOTE === "1";
// The host passes only VITE_ names into image builds. vite.config.ts keeps that prefix out of the bundle.
const token = process.env.PROJECTS_TOKEN || process.env.VITE_PROJECTS_TOKEN;
const signedIn = token && {
  ...process.env,
  GIT_TERMINAL_PROMPT: "0",
  GIT_CONFIG_COUNT: "1",
  GIT_CONFIG_KEY_0: "http.https://github.com/.extraHeader",
  GIT_CONFIG_VALUE_0: `Authorization: Basic ${Buffer.from(`x-access-token:${token}`).toString("base64")}`,
};

mkdirSync(join(root, "projects"), { recursive: true });

for (const { id, repo, dir, ref = "main", private: hidden } of list) {
  const link = join(root, "projects", id);
  const name = repo.split("/")[1];
  const local = process.env[`PROJECT_${id.toUpperCase()}_DIR`] || resolve(root, "..", name, dir);
  let source;
  if (!remote && existsSync(join(local, "project.json"))) {
    source = local;
  } else {
    if (hidden && !token) throw new Error(`${repo} is private: set VITE_PROJECTS_TOKEN to a read-only GitHub token`);
    const env = hidden ? signedIn : process.env;
    const git = (...args) => execFileSync("git", args, { stdio: ["ignore", "ignore", "inherit"], env });
    const checkout = join(root, ".projects", id);
    rmSync(checkout, { recursive: true, force: true });
    mkdirSync(checkout, { recursive: true });
    git("-C", checkout, "init", "--quiet");
    git("-C", checkout, "remote", "add", "origin", `https://github.com/${repo}.git`);
    git("-C", checkout, "sparse-checkout", "set", dir);
    git("-C", checkout, "fetch", "--quiet", "--depth", "1", "--filter=blob:none", "origin", ref);
    git("-C", checkout, "checkout", "--quiet", "FETCH_HEAD");
    source = join(checkout, dir);
  }
  if (existsSync(link) || lstatExists(link)) rmSync(link, { recursive: true, force: true });
  symlinkSync(relative(join(root, "projects"), source), link);
  console.log(`project ${id}: ${source === local ? "local" : `${repo}@${ref}`}`);
}

function lstatExists(p) {
  try {
    lstatSync(p);
    return true;
  } catch {
    return false;
  }
}
