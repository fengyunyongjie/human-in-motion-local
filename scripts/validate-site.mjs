import { execFileSync } from "node:child_process";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const siteRoot = path.join(repoRoot, "site", "human-in-motion.ai");

const requiredFiles = [
  "index.html",
  "app.js",
  "asset-runtime.js",
  "i18n.js",
  "part-BX47ENXK.js",
  "part-OLOMCKEL.js",
  "part-PKHAJ34E.js",
  "part-YGWLDYU4.js",
  "far.wasm",
  "far_work.js",
  "body_rt.wasm",
  "flesh.wasm",
  "low.wasm",
  "cloth/cloth_rt.wasm",
  "cloth/tank_shorts.bin.json",
  "hair/bun.bin.json",
  "anat/anat.bin.json",
  "anat/skel.bin.json",
  "data/body.bin.json",
  "data/corr.bin.json",
  "data/wobble.bin.json",
  "data/low.bin.json",
  "face/under_v5.bin.json",
  "piano/song.mp3",
  ...[36, 42, 48, 51, 54, 57, 60, 63, 66, 69, 72, 75, 78, 81].map(
    (note) => `piano/${note}.mp3`,
  ),
];

const javascriptFiles = [
  "app.js",
  "asset-runtime.js",
  "i18n.js",
  "part-BX47ENXK.js",
  "part-OLOMCKEL.js",
  "part-PKHAJ34E.js",
  "part-YGWLDYU4.js",
  "far_work.js",
];

const httpFiles = [
  "index.html",
  "app.js",
  "i18n.js",
  "far.wasm",
  "far_work.js",
  "cloth/cloth_rt.wasm",
  "cloth/tank_shorts.bin.json",
  "piano/song.mp3",
];

let checks = 0;

function check(condition, message) {
  checks += 1;
  if (!condition) throw new Error(message);
}

async function readSiteFile(relativePath) {
  return readFile(path.join(siteRoot, relativePath));
}

async function validateFiles() {
  for (const relativePath of requiredFiles) {
    const file = path.join(siteRoot, relativePath);
    const fileStats = await stat(file).catch(() => null);
    check(
      fileStats?.isFile() && fileStats.size > 0,
      `missing or empty: ${relativePath}`,
    );
  }

  for (const relativePath of javascriptFiles) {
    const source = await readSiteFile(relativePath);
    try {
      execFileSync(process.execPath, ["--input-type=module", "--check"], {
        input: source,
        stdio: ["pipe", "pipe", "pipe"],
      });
    } catch (error) {
      const details = error.stderr?.toString().trim() || error.message;
      throw new Error(`JavaScript syntax error in ${relativePath}: ${details}`);
    }
    checks += 1;
  }

  for (const relativePath of ["index.html", "app.js", "i18n.js"]) {
    const source = (await readSiteFile(relativePath)).toString();
    check(source.length > 0, `empty source: ${relativePath}`);
  }

  const index = (await readSiteFile("index.html")).toString();
  check(index.includes('src="app.js"'), "index.html does not load app.js");
  check(index.includes('id="language-select"'), "language selector is missing");
  check(index.includes('value="zh-CN"'), "Chinese language option is missing");

  const app = (await readSiteFile("app.js")).toString();
  check(app.includes("startApplication"), "application bootstrap is missing");
  check(app.includes("renderFrame"), "animation loop is missing");
  check(app.includes("loadBodyAssets"), "body asset loader is missing");
  check(app.includes("prefetchAssets"), "asset prefetcher is missing");
  check(
    app.includes('from "./asset-runtime.js"'),
    "asset runtime module is not imported",
  );
  check(app.includes("createMusicControl"), "music control is missing");
  check(
    app.includes("createAnatomyScene"),
    "anatomy scene factory is missing",
  );
  check(
    app.includes("toggleAnatomyLayer"),
    "anatomy layer control is missing",
  );
  check(
    app.includes("syncAnatomyLayers"),
    "anatomy layer synchronizer is missing",
  );

  const i18n = (await readSiteFile("i18n.js")).toString();
  check(i18n.includes('"zh-CN"'), "Chinese locale is missing");
  check(
    i18n.includes("language-select"),
    "language selector wiring is missing",
  );

  const wasmFiles = [
    "far.wasm",
    "body_rt.wasm",
    "flesh.wasm",
    "low.wasm",
    "cloth/cloth_rt.wasm",
  ];
  for (const relativePath of wasmFiles) {
    const bytes = await readSiteFile(relativePath);
    check(
      bytes.subarray(0, 4).equals(Buffer.from([0, 97, 115, 109])),
      `invalid WebAssembly header: ${relativePath}`,
    );
  }

  const jsonFiles = requiredFiles.filter((relativePath) =>
    relativePath.endsWith(".json"),
  );
  for (const relativePath of jsonFiles) {
    try {
      JSON.parse((await readSiteFile(relativePath)).toString());
    } catch (error) {
      throw new Error(`invalid JSON in ${relativePath}: ${error.message}`);
    }
    checks += 1;
  }
}

async function validateHttp(baseUrl) {
  const base = new URL(baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`);
  for (const relativePath of httpFiles) {
    const response = await fetch(new URL(relativePath, base));
    check(response.ok, `${relativePath}: HTTP ${response.status}`);
  }
}

try {
  await validateFiles();
  const urlArgument = process.argv.find((argument) =>
    argument.startsWith("--url="),
  );
  if (urlArgument) await validateHttp(urlArgument.slice("--url=".length));
  console.log(
    `[validate-site] ${checks} checks passed${urlArgument ? " (static + HTTP)" : ""}`,
  );
} catch (error) {
  console.error(`[validate-site] ${error.message}`);
  process.exitCode = 1;
}
