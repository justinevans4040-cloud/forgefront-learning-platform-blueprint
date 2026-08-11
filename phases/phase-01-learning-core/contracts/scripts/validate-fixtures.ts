import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";
import {
  CurriculumPackageSchema,
  ProgressStoreSchema,
  LearnerProfileSchema,
  EntitlementSnapshotSchema,
  AppEntitlementSchema,
  ScenarioManifestSchema,
  LabLaunchTokenClaimsSchema,
  LabEvidenceSchema,
  assertCurriculumIntegrity,
  assertTokenHasNoCommands,
  migrateProgressStore,
} from "../src/index.js";

const here = dirname(fileURLToPath(import.meta.url));
const fixturesRoot = join(here, "..", "fixtures");

const schemaByPrefix: Record<string, z.ZodTypeAny> = {
  "curriculum-package": CurriculumPackageSchema,
  "progress-store": ProgressStoreSchema,
  "learner-profile": LearnerProfileSchema,
  "entitlement-snapshot": EntitlementSnapshotSchema,
  "app-entitlement": AppEntitlementSchema,
  "scenario-manifest": ScenarioManifestSchema,
  "lab-launch-token": LabLaunchTokenClaimsSchema,
  "lab-evidence": LabEvidenceSchema,
};

function pickSchema(fileName: string): z.ZodTypeAny {
  const key = Object.keys(schemaByPrefix).find((prefix) =>
    fileName.startsWith(prefix),
  );
  if (!key) {
    throw new Error(`No schema mapping for fixture ${fileName}`);
  }
  return schemaByPrefix[key]!;
}

let failures = 0;

function validateDir(dir: string, expectValid: boolean): void {
  const abs = join(fixturesRoot, dir);
  for (const file of readdirSync(abs).filter((f) => f.endsWith(".json"))) {
    const raw = JSON.parse(readFileSync(join(abs, file), "utf8")) as unknown;
    const schema = pickSchema(file);
    const result = schema.safeParse(raw);
    if (expectValid && !result.success) {
      console.error(`VALID fixture failed: ${file}`);
      console.error(result.error.message);
      failures += 1;
      continue;
    }
    if (!expectValid && result.success) {
      console.error(`INVALID fixture unexpectedly passed: ${file}`);
      failures += 1;
      continue;
    }
    if (expectValid && result.success) {
      if (file.startsWith("curriculum-package")) {
        const integrity = assertCurriculumIntegrity(result.data);
        if (integrity.length) {
          console.error(`Curriculum integrity failed: ${file}`, integrity);
          failures += 1;
        }
      }
      if (file.startsWith("lab-launch-token")) {
        assertTokenHasNoCommands(result.data);
      }
      if (file.startsWith("progress-store")) {
        migrateProgressStore(result.data);
      }
    }
    console.log(`${expectValid ? "ok valid" : "ok invalid"}: ${file}`);
  }
}

validateDir("valid", true);
validateDir("invalid", false);

if (failures > 0) {
  console.error(`Fixture validation failed (${failures})`);
  process.exit(1);
}

console.log("All fixtures behaved as expected.");
