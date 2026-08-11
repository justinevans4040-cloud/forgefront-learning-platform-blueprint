import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { zodToJsonSchema } from "zod-to-json-schema";
import {
  CurriculumPackageSchema,
  ProgressStoreSchema,
  LearnerProfileSchema,
  EntitlementSnapshotSchema,
  AppEntitlementSchema,
  ScenarioManifestSchema,
  LabLaunchTokenClaimsSchema,
  LabEvidenceSchema,
} from "../src/index.js";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "..", "json-schema");
mkdirSync(outDir, { recursive: true });

const docs = [
  ["curriculum-package.schema.json", CurriculumPackageSchema],
  ["progress-store.schema.json", ProgressStoreSchema],
  ["learner-profile.schema.json", LearnerProfileSchema],
  ["app-entitlement.schema.json", AppEntitlementSchema],
  ["entitlement-snapshot.schema.json", EntitlementSnapshotSchema],
  ["scenario-manifest.schema.json", ScenarioManifestSchema],
  ["lab-launch-token-claims.schema.json", LabLaunchTokenClaimsSchema],
  ["lab-evidence.schema.json", LabEvidenceSchema],
] as const;

for (const [filename, schema] of docs) {
  const jsonSchema = zodToJsonSchema(schema, {
    name: filename.replace(".schema.json", ""),
    $refStrategy: "none",
  });
  const target = join(outDir, filename);
  writeFileSync(target, `${JSON.stringify(jsonSchema, null, 2)}\n`, "utf8");
  console.log(`wrote ${filename}`);
}

console.log("JSON Schema generation complete.");
