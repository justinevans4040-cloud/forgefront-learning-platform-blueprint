import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  CurriculumPackageSchema,
  assertCurriculumIntegrity,
  type CurriculumPackage,
} from "../src/index.js";

const here = dirname(fileURLToPath(import.meta.url));
const samplePath = join(
  here,
  "..",
  "fixtures",
  "valid",
  "curriculum-package.data-analytics.slice-01.json",
);

const pkg = CurriculumPackageSchema.parse(
  JSON.parse(readFileSync(samplePath, "utf8")),
) as CurriculumPackage;

const integrity = assertCurriculumIntegrity(pkg);
if (integrity.length) {
  console.error("Parity/integrity errors:", integrity);
  process.exit(1);
}

function walkLocalized(
  value: unknown,
  path: string,
  errors: string[],
): void {
  if (Array.isArray(value)) {
    value.forEach((item, i) => walkLocalized(item, `${path}[${i}]`, errors));
    return;
  }
  if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    const keys = Object.keys(obj);
    if (keys.includes("en") || keys.includes("es")) {
      if (typeof obj.en !== "string" || obj.en.trim().length === 0) {
        errors.push(`${path}.en missing or empty`);
      }
      if (typeof obj.es !== "string" || obj.es.trim().length === 0) {
        errors.push(`${path}.es missing or empty`);
      }
      if (
        typeof obj.en === "string" &&
        typeof obj.es === "string" &&
        obj.en.trim() === obj.es.trim()
      ) {
        // Identical strings are allowed for proper nouns but flagged as soft warning
        console.warn(`warn: identical EN/ES at ${path} (verify intentional)`);
      }
      return;
    }
    for (const [k, v] of Object.entries(obj)) {
      walkLocalized(v, `${path}.${k}`, errors);
    }
  }
}

const errors: string[] = [];
walkLocalized(pkg, "curriculum", errors);

if (errors.length) {
  console.error("Bilingual parity failed:");
  for (const e of errors) console.error(` - ${e}`);
  process.exit(1);
}

console.log(
  `Parity OK for ${pkg.app_id} curriculum ${pkg.curriculum_version} (${pkg.lessons.length} lessons).`,
);
