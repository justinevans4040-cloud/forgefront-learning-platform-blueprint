import { z } from "zod";
import {
  IsoDateTimeSchema,
  LocaleSchema,
  NonEmptyIdSchema,
  SchemaEnvelopeSchema,
} from "./common.js";

export const ProgressStateSchema = z.enum([
  "viewed",
  "understood",
  "applied",
  "validated",
  "mastered",
]);
export type ProgressState = z.infer<typeof ProgressStateSchema>;

export const AccessibilitySettingsSchema = z.object({
  high_contrast: z.boolean().default(false),
  reduced_motion: z.boolean().default(false),
  text_size: z.enum(["standard", "large", "xlarge"]).default("standard"),
});

export const LearnerProfileSchema = SchemaEnvelopeSchema.extend({
  kind: z.literal("learner_profile"),
  learner_id: NonEmptyIdSchema,
  display_name: z.string().min(1).max(120),
  locale: LocaleSchema,
  accessibility: AccessibilitySettingsSchema.default({}),
  created_at: IsoDateTimeSchema,
});

export const AssessmentAttemptSchema = z.object({
  attempt_id: NonEmptyIdSchema,
  item_id: NonEmptyIdSchema,
  lesson_id: NonEmptyIdSchema,
  response: z.unknown(),
  result: z.enum(["pass", "fail"]),
  confidence: z.number().min(0).max(1).optional(),
  timestamp: IsoDateTimeSchema,
});

export const ProgressRecordSchema = z.object({
  lesson_id: NonEmptyIdSchema,
  viewed: z.boolean().default(false),
  understood: z.boolean().default(false),
  applied: z.boolean().default(false),
  validated: z.boolean().default(false),
  mastered: z.boolean().default(false),
  highest_state: ProgressStateSchema.default("viewed"),
  updated_at: IsoDateTimeSchema,
  evidence_refs: z.array(NonEmptyIdSchema).default([]),
});

export const ProgressStoreSchema = SchemaEnvelopeSchema.extend({
  kind: z.literal("progress_store"),
  learner_id: NonEmptyIdSchema,
  app_id: NonEmptyIdSchema,
  records: z.array(ProgressRecordSchema),
  attempts: z.array(AssessmentAttemptSchema).default([]),
  migrated_from_schema_version: z.number().int().nonnegative().optional(),
});

export type ProgressStore = z.infer<typeof ProgressStoreSchema>;
export type ProgressRecord = z.infer<typeof ProgressRecordSchema>;

const STATE_ORDER: ProgressState[] = [
  "viewed",
  "understood",
  "applied",
  "validated",
  "mastered",
];

export function deriveHighestState(record: Omit<ProgressRecord, "highest_state" | "updated_at" | "evidence_refs"> & Partial<ProgressRecord>): ProgressState {
  let highest: ProgressState = "viewed";
  for (const state of STATE_ORDER) {
    if (record[state] === true) highest = state;
  }
  return highest;
}

/** Non-destructive migration stub: v1 identity migration. */
export function migrateProgressStore(raw: unknown): ProgressStore {
  const parsed = ProgressStoreSchema.parse(raw);
  return {
    ...parsed,
    records: parsed.records.map((r) => ({
      ...r,
      highest_state: deriveHighestState(r),
    })),
  };
}
