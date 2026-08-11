import { z } from "zod";

/** Schema family id for ForgeFront Learning Core v1 documents. */
export const LEARNING_CORE_SCHEMA_ID = "forgefront.learning.core/v1" as const;

export const LocaleSchema = z.enum(["en", "es"]);
export type Locale = z.infer<typeof LocaleSchema>;

export const IsoDateTimeSchema = z.string().datetime({ offset: true });

export const NonEmptyIdSchema = z
  .string()
  .min(1)
  .max(128)
  .regex(/^[a-z0-9][a-z0-9._:-]*$/i, "IDs must be stable slug-like tokens");

export const SchemaEnvelopeSchema = z.object({
  schema_id: z.literal(LEARNING_CORE_SCHEMA_ID),
  schema_version: z.literal(1),
});

export type SchemaEnvelope = z.infer<typeof SchemaEnvelopeSchema>;
