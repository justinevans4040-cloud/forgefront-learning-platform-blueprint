import { z } from "zod";
import {
  IsoDateTimeSchema,
  NonEmptyIdSchema,
  SchemaEnvelopeSchema,
} from "./common.js";

export const LicenseStateSchema = z.enum([
  "unknown",
  "demo",
  "active",
  "grace",
  "expired",
  "revoked",
]);

export const EntitlementSourceSchema = z.enum([
  "microsoft_store",
  "stripe",
  "dev_override",
  "none",
]);

export const AppEntitlementSchema = SchemaEnvelopeSchema.extend({
  kind: z.literal("app_entitlement"),
  product_id: NonEmptyIdSchema,
  license_state: LicenseStateSchema,
  last_verified: IsoDateTimeSchema,
  grace_state: z.enum(["none", "active", "exhausted"]).default("none"),
  source: EntitlementSourceSchema,
  /** Must be produced outside the renderer; never trust UI self-assertion. */
  verified_outside_renderer: z.literal(true),
});

export const EntitlementSnapshotSchema = SchemaEnvelopeSchema.extend({
  kind: z.literal("entitlement_snapshot"),
  learner_id: NonEmptyIdSchema,
  entitlements: z.array(AppEntitlementSchema).min(1),
  captured_at: IsoDateTimeSchema,
});

export type AppEntitlement = z.infer<typeof AppEntitlementSchema>;
export type EntitlementSnapshot = z.infer<typeof EntitlementSnapshotSchema>;
