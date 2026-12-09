/**
 * Checks a packed `@narmi/design_system` tarball against the byte budgets in
 * `scripts/bundleBudget.json`.
 *
 * Budgets are 1.5x the sizes of 6.39.1. `tarball` is the size of the `.tgz`
 * itself, which catches anything bundled by mistake (duplicated icon fonts,
 * stray assets). `gzip` is the gzipped size of the files consumers ship.
 *
 * Usage:
 *   npm pack --ignore-scripts --pack-destination pack
 *   node scripts/checkBundleSize.mjs pack/narmi-design_system-x.y.z.tgz
 *
 * Exits 1 when any budget is exceeded. Pass `--report <file>` to also write
 * the result table as markdown.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const SCRIPTS_DIR = path.dirname(fileURLToPath(import.meta.url));
const budget = JSON.parse(
  fs.readFileSync(path.join(SCRIPTS_DIR, "bundleBudget.json"), "utf8"),
);

const args = process.argv.slice(2);
const reportFlag = args.indexOf("--report");
const reportPath = reportFlag === -1 ? null : args[reportFlag + 1];
const tarball = args.find((arg) => arg.endsWith(".tgz"));

if (!tarball || (reportFlag !== -1 && !reportPath)) {
  console.error(
    "Usage: node scripts/checkBundleSize.mjs <tarball.tgz> [--report <file>]",
  );
  process.exit(2);
}

const extractDir = fs.mkdtempSync(path.join(os.tmpdir(), "nds-bundle-size-"));
execFileSync("tar", ["-xzf", tarball, "-C", extractDir]);
const packageDir = path.join(extractDir, "package");
const { version } = JSON.parse(
  fs.readFileSync(path.join(packageDir, "package.json"), "utf8"),
);

const rows = [
  { name: "tarball", size: fs.statSync(tarball).size, limit: budget.tarball },
  ...Object.entries(budget.gzip).map(([file, limit]) => {
    const filePath = path.join(packageDir, file);
    return {
      name: `${file} (gzip)`,
      // A budgeted file that is gone means the budget needs updating.
      size: fs.existsSync(filePath)
        ? gzipSync(fs.readFileSync(filePath), { level: 9 }).length
        : null,
      limit,
    };
  }),
];
fs.rmSync(extractDir, { recursive: true, force: true });

const kb = (bytes) => `${(bytes / 1000).toFixed(1)} kB`;
const isOver = ({ size, limit }) => size === null || size > limit;

const report = [
  `Bundle size for \`@narmi/design_system@${version}\``,
  "",
  "| File | Size | Budget | Used | |",
  "| --- | ---: | ---: | ---: | --- |",
  ...rows.map((row) =>
    row.size === null
      ? `| ${row.name} | missing | ${kb(row.limit)} | | ❌ |`
      : `| ${row.name} | ${kb(row.size)} | ${kb(row.limit)} | ${Math.round(
          (row.size / row.limit) * 100,
        )}% | ${isOver(row) ? "❌" : "✅"} |`,
  ),
  "",
].join("\n");

console.log(report);
if (reportPath) fs.writeFileSync(reportPath, report);
if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
}

if (rows.some(isOver)) {
  console.error(
    "Bundle size budget exceeded. If the growth is intended, raise the limit in scripts/bundleBudget.json.",
  );
  process.exit(1);
}
