import { z } from "zod";
import {
  IsoDateTimeSchema,
  LocaleSchema,
  NonEmptyIdSchema,
  SchemaEnvelopeSchema,
} from "./common.js";

export const EnvironmentClassSchema = z.enum([
  "explain",
  "simulate",
  "sandbox",
  "local",
  "connected",
]);

export const ScenarioManifestSchema = SchemaEnvelopeSchema.extend({
  kind: z.literal("scenario_manifest"),
  scenario_id: NonEmptyIdSchema,
  version: z.string().min(1),
  subject_app: NonEmptyIdSchema,
  lesson_id: NonEmptyIdSchema,
  language: LocaleSchema,
  environment_class: EnvironmentClassSchema,
  required_entitlements: z.array(NonEmptyIdSchema).min(1),
  objectives: z.array(z.string().min(1)).min(1),
  prerequisites: z.array(NonEmptyIdSchema).default([]),
  allowed_commands: z.array(z.string().min(1)).default([]),
  forbidden_actions: z.array(z.string().min(1)).default([]),
  requested_scopes: z
    .array(z.enum(["filesystem", "network", "process", "connector"]))
    .default([]),
  validation_checks: z
    .array(
      z.object({
        check_id: NonEmptyIdSchema,
        description: z.string().min(1),
      }),
    )
    .min(1),
  cleanup_policy: z.enum(["reset", "preserve_artifact", "destroy"]),
  artifact_policy: z.enum(["none", "minimal", "full"]),
  time_to_live_seconds: z.number().int().positive(),
  source_review: z.object({
    author: z.string().min(1),
    reviewer: z.string().min(1),
    reviewed_at: IsoDateTimeSchema,
    change_log: z.string().min(1),
  }),
});

/**
 * One-time launch token payload (claims). Signature is applied by the bridge;
 * this schema is the unsigned claim set. MUST NOT contain shell commands.
 */
export const LabLaunchTokenClaimsSchema = SchemaEnvelopeSchema.extend({
  kind: z.literal("lab_launch_token_claims"),
  launch_id: NonEmptyIdSchema,
  scenario_id: NonEmptyIdSchema,
  scenario_version: z.string().min(1),
  app_id: NonEmptyIdSchema,
  lesson_id: NonEmptyIdSchema,
  learner_id: NonEmptyIdSchema,
  locale: LocaleSchema,
  scopes: z.array(z.enum(["filesystem", "network", "process", "connector"])),
  nonce: z.string().min(16),
  iat: IsoDateTimeSchema,
  exp: IsoDateTimeSchema,
  audience: z.literal("terminal-forge"),
});

export const LabEvidenceSchema = SchemaEnvelopeSchema.extend({
  kind: z.literal("lab_evidence"),
  launch_id: NonEmptyIdSchema,
  scenario_id: NonEmptyIdSchema,
  checks: z.array(
    z.object({
      check_id: NonEmptyIdSchema,
      passed: z.boolean(),
      detail: z.string().optional(),
    }),
  ),
  score: z.number().min(0).max(1).optional(),
  artifact_refs: z.array(NonEmptyIdSchema).default([]),
  completed_at: IsoDateTimeSchema,
  /** Opaque signature produced by Terminal Forge; verified by subject app. */
  completion_signature: z.string().min(32),
});

export type ScenarioManifest = z.infer<typeof ScenarioManifestSchema>;
export type LabLaunchTokenClaims = z.infer<typeof LabLaunchTokenClaimsSchema>;
export type LabEvidence = z.infer<typeof LabEvidenceSchema>;

export function assertTokenHasNoCommands(claims: LabLaunchTokenClaims): void {
  const serialized = JSON.stringify(claims).toLowerCase();
  const banned = ["cmd.exe", "/bin/sh", "powershell -", "&&", "| bash"];
  for (const token of banned) {
    if (serialized.includes(token)) {
      throw new Error("Launch token must not embed shell command material");
    }
  }
}
