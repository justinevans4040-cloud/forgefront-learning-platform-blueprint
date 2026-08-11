export {
  LEARNING_CORE_SCHEMA_ID,
  LocaleSchema,
  IsoDateTimeSchema,
  NonEmptyIdSchema,
  SchemaEnvelopeSchema,
} from "./common.js";
export type { Locale, SchemaEnvelope } from "./common.js";

export {
  LocalizedStringSchema,
  SourceRecordSchema,
  AssessmentItemSchema,
  LabMappingSchema,
  LessonSchema,
  LearningPathSchema,
  ConceptSchema,
  CurriculumPackageSchema,
  assertCurriculumIntegrity,
} from "./curriculum.js";
export type {
  CurriculumPackage,
  Lesson,
  LearningPath,
} from "./curriculum.js";

export {
  ProgressStateSchema,
  AccessibilitySettingsSchema,
  LearnerProfileSchema,
  AssessmentAttemptSchema,
  ProgressRecordSchema,
  ProgressStoreSchema,
  deriveHighestState,
  migrateProgressStore,
} from "./progress.js";
export type {
  ProgressState,
  ProgressStore,
  ProgressRecord,
} from "./progress.js";

export {
  LicenseStateSchema,
  EntitlementSourceSchema,
  AppEntitlementSchema,
  EntitlementSnapshotSchema,
} from "./entitlement.js";
export type { AppEntitlement, EntitlementSnapshot } from "./entitlement.js";

export {
  EnvironmentClassSchema,
  ScenarioManifestSchema,
  LabLaunchTokenClaimsSchema,
  LabEvidenceSchema,
  assertTokenHasNoCommands,
} from "./terminal-forge.js";
export type {
  ScenarioManifest,
  LabLaunchTokenClaims,
  LabEvidence,
} from "./terminal-forge.js";
