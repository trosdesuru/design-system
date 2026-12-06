import { z } from "zod";

export const RegistryItemTypeSchema = z.enum([
  "registry:lib",
  "registry:style",
  "registry:ui",
]);

export const RegistryFileSchema = z.object({
  path: z.string().min(1, "La ruta del archivo no puede estar vacía"),
  type: RegistryItemTypeSchema,
});

export const RegistryItemSchema = z.object({
  name: z
    .string()
    .regex(
      /^[a-z0-9-]+$/,
      "El nombre del ítem debe estar en kebab-case (a-z, 0-9, -)",
    ),
  type: RegistryItemTypeSchema,
  title: z.string().min(1, "El título del ítem es obligatorio"),
  description: z.string().min(1, "La descripción del ítem es obligatoria"),
  dependencies: z.array(z.string().min(1)).optional(),
  registryDependencies: z.array(z.string().min(1)).optional(),
  files: z.array(RegistryFileSchema).min(1),
});

export const RegistryManifestSchema = z
  .object({
    $schema: z.url(),
    name: z.string().min(1),
    homepage: z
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
          message: `Ítem duplicado en registry.json: "${item.name}"`,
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

export type RegistryItemType = z.infer<typeof RegistryItemTypeSchema>;
export type RegistryFile = z.infer<typeof RegistryFileSchema>;
export type RegistryItem = z.infer<typeof RegistryItemSchema>;
export type RegistryManifest = z.infer<typeof RegistryManifestSchema>;
