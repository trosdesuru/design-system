import {
  RegistryManifestSchema,
  type RegistryManifest,
} from "@/registry/schema";
import { telemetry } from "@/shared/lib/telemetry";

export * from "@/registry/schema";

export function parseRegistryManifestSafe(input: unknown): {
  success: boolean;
  data?: RegistryManifest;
} {
  const result = RegistryManifestSchema.safeParse(input);

  if (!result.success) {
    telemetry.error("Fallo de validación de contrato en registry.json", {
      component: "RegistryManifestSchema",
      action: "safeParse",
      metadata: {
        issues: result.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
      error: result.error,
    });
    return { success: false };
  }

  return { success: true, data: result.data };
}
