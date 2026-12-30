import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

const version = (await readFile(path.join(repoRoot, "VERSION"), "utf8")).trim();
const changelog = await readFile(path.join(repoRoot, "CHANGELOG.md"), "utf8");
const expectedArgument = process.argv.find((argument) =>
  argument.startsWith("--version="),
);
const expectedVersion = expectedArgument?.slice("--version=".length);

if (!/^\d+\.\d+\.\d+$/.test(version)) {
  throw new Error(`VERSION is not a valid semantic version: ${version}`);
}
if (expectedVersion && expectedVersion !== version) {
  throw new Error(`tag version ${expectedVersion} does not match VERSION ${version}`);
}
if (!changelog.includes(`[${version}]`)) {
  throw new Error(`CHANGELOG.md has no entry for [${version}]`);
}

execFileSync(process.execPath, [path.join(repoRoot, "scripts", "validate-site.mjs")], {
  stdio: "inherit",
});
console.log(`[release-check] v${version} is ready`);
