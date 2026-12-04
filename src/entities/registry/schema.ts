import { z } from "zod";
import { telemetry } from "@/shared/lib/telemetry";

export const RegistryItemTypeSchema = z.enum([
  "registry:lib",
  "registry:style",
  "registry:ui",
]);

export const RegistryFileSchema = z.object({
  path: z.string().min(1, "La ruta del archivo no puede estar vacia"),
  type: RegistryItemTypeSchema,
});

export const RegistryItemSchema = z.object({
  name: z
    .string()
    .regex(
      /^[a-z0-9-]+$/,
      "El nombre del item debe estar en kebab-case (a-z, 0-9, -)",
    ),
  type: RegistryItemTypeSchema,
  title: z.string().min(1),
  description: z.string().min(1),
  dependencies: z.array(z.string().min(1)).optional(),
  registryDependencies: z.array(z.string().min(1)).optional(),
  files: z.array(RegistryFileSchema).min(1),
});

export const RegistryManifestSchema = z
  .object({
    $schema: z.string().url(),
    name: z.string().min(1),
    homepage: z
      .string()
      .url()
      .refine(
        (url) => !url.includes("localhost") && !url.includes("127.0.0.1"),
        "El campo homepage de registry.json no puede apuntar a localhost",
      ),
    items: z.array(RegistryItemSchema).min(1),
  })
  .superRefine((manifest, ctx) => {
    const declaredNames = new Set<string>();

    for (const [index, item] of manifest.items.entries()) {
      if (declaredNames.has(item.name)) {
        ctx.addIssue({
          code: "custom",
          path: ["items", index, "name"],
          message: `Item duplicado en registry.json: "${item.name}"`,
        });
      }
      declaredNames.add(item.name);
    }

    for (const [index, item] of manifest.items.entries()) {
      for (const dep of item.registryDependencies ?? []) {
        if (!declaredNames.has(dep)) {
          ctx.addIssue({
            code: "custom",
            path: ["items", index, "registryDependencies"],
            message: `La dependencia interna "${dep}" declarada en "${item.name}" no existe en registry.json`,
          });
        }
      }
    }
  });

export type RegistryManifest = z.infer<typeof RegistryManifestSchema>;
export type RegistryItem = z.infer<typeof RegistryItemSchema>;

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
