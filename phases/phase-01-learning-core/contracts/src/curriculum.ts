import { z } from "zod";
import {
  IsoDateTimeSchema,
  NonEmptyIdSchema,
  SchemaEnvelopeSchema,
} from "./common.js";

export const LocalizedStringSchema = z.object({
  en: z.string().min(1),
  es: z.string().min(1),
});

export const SourceRecordSchema = z.object({
  source_id: NonEmptyIdSchema,
  title: z.string().min(1),
  publisher: z.string().min(1).optional(),
  url: z.string().url().optional(),
  reviewed_at: IsoDateTimeSchema,
  applicable_lessons: z.array(NonEmptyIdSchema).default([]),
});

export const AssessmentItemSchema = z.object({
  item_id: NonEmptyIdSchema,
  kind: z.enum([
    "retrieval",
    "prediction",
    "diagnosis",
    "misconception",
    "confidence",
  ]),
  prompt: LocalizedStringSchema,
  rationale: LocalizedStringSchema.optional(),
});

export const LabMappingSchema = z.object({
  scenario_id: NonEmptyIdSchema,
  required: z.boolean().default(true),
  environment_class: z.enum(["explain", "simulate", "sandbox", "local", "connected"]),
  capstone_kind: z.enum(["practice", "test"]),
});

export const LessonSchema = z.object({
  lesson_id: NonEmptyIdSchema,
  version: z.string().min(1),
  path_id: NonEmptyIdSchema,
  difficulty: z.enum(["intro", "core", "advanced"]),
  estimated_minutes: z.number().int().positive(),
  objectives: z.array(LocalizedStringSchema).min(1),
  theory: LocalizedStringSchema,
  mental_model: LocalizedStringSchema,
  risks: z.array(LocalizedStringSchema).default([]),
  best_practice_gate: z.array(LocalizedStringSchema).min(1),
  checks: z.array(AssessmentItemSchema).min(1),
  lab_mapping: LabMappingSchema.optional(),
  source_records: z.array(NonEmptyIdSchema).default([]),
});

export const LearningPathSchema = z.object({
  path_id: NonEmptyIdSchema,
  title: LocalizedStringSchema,
  sequence: z.array(NonEmptyIdSchema).min(1),
  prerequisites: z.array(NonEmptyIdSchema).default([]),
  mastery_requirements: z
    .array(z.enum(["understood", "applied", "validated", "mastered"]))
    .default(["validated"]),
});

export const ConceptSchema = z.object({
  concept_id: NonEmptyIdSchema,
  terms: LocalizedStringSchema,
  definition: LocalizedStringSchema,
  prerequisites: z.array(NonEmptyIdSchema).default([]),
  related_lessons: z.array(NonEmptyIdSchema).default([]),
  source_records: z.array(NonEmptyIdSchema).default([]),
});

export const CurriculumPackageSchema = SchemaEnvelopeSchema.extend({
  kind: z.literal("curriculum_package"),
  app_id: NonEmptyIdSchema,
  curriculum_version: z.string().min(1),
  language_bundle: z.literal("en+es"),
  checksum: z.string().min(8),
  release_notes: LocalizedStringSchema,
  paths: z.array(LearningPathSchema).min(1),
  lessons: z.array(LessonSchema).min(1),
  concepts: z.array(ConceptSchema).default([]),
  sources: z.array(SourceRecordSchema).default([]),
});

export type CurriculumPackage = z.infer<typeof CurriculumPackageSchema>;
export type Lesson = z.infer<typeof LessonSchema>;
export type LearningPath = z.infer<typeof LearningPathSchema>;

/** Structural EN/ES parity: every LocalizedString must have both locales non-empty (enforced by schema). */
export function assertCurriculumIntegrity(pkg: CurriculumPackage): string[] {
  const errors: string[] = [];
  const lessonIds = new Set(pkg.lessons.map((l) => l.lesson_id));
  const pathIds = new Set(pkg.paths.map((p) => p.path_id));
  const sourceIds = new Set(pkg.sources.map((s) => s.source_id));

  for (const path of pkg.paths) {
    if (!pathIds.has(path.path_id)) continue;
    for (const lessonId of path.sequence) {
      if (!lessonIds.has(lessonId)) {
        errors.push(`path ${path.path_id} references missing lesson ${lessonId}`);
      }
    }
  }

  for (const lesson of pkg.lessons) {
    if (!pathIds.has(lesson.path_id)) {
      errors.push(`lesson ${lesson.lesson_id} references missing path ${lesson.path_id}`);
    }
    for (const sourceId of lesson.source_records) {
      if (!sourceIds.has(sourceId)) {
        errors.push(`lesson ${lesson.lesson_id} references missing source ${sourceId}`);
      }
    }
  }

  return errors;
}
