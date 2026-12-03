import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import registryJson from "../../registry.json";
import { COMPONENT_CATALOG } from "@/entities/component";
import { RegistryManifestSchema } from "@/entities/registry/schema";

const ROOT_DIR = path.resolve(__dirname, "../..");

describe("Contrato Zero Trust de registry.json y catalogo", () => {
  it("cumple estrictamente el esquema Zod de RegistryManifest", () => {
    const parsed = RegistryManifestSchema.safeParse(registryJson);
    expect(parsed.success).toBe(true);
  });

  it("todos los archivos declarados en registry.json existen en disco", () => {
    const manifest = RegistryManifestSchema.parse(registryJson);

    for (const item of manifest.items) {
      for (const file of item.files) {
        const absolutePath = path.join(ROOT_DIR, file.path);
        expect(
          fs.existsSync(absolutePath),
          `Archivo faltante para "${item.name}": ${file.path}`,
        ).toBe(true);
      }
    }
  });

  it("todos los componentes documentados en COMPONENT_CATALOG existen en registry.json", () => {
    const manifest = RegistryManifestSchema.parse(registryJson);
    const registryBySlug = new Map(
      manifest.items.map((item) => [item.name, item]),
    );

    for (const doc of COMPONENT_CATALOG) {
      const registryItem = registryBySlug.get(doc.slug);
      expect(
        registryItem,
        `El componente "${doc.slug}" del catalogo no esta registrado en registry.json`,
      ).toBeDefined();
      expect(registryItem?.type).toBe("registry:ui");
    }
  });

  it("ningun componente en src/registry/ usa colores hexadecimales quemados", () => {
    const registryDir = path.join(ROOT_DIR, "src/registry");
    const hexColorRegex = /#[0-9a-fA-F]{3,8}\b/;

    function scanDir(dir: string) {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          scanDir(fullPath);
        } else if (entry.name.endsWith(".tsx")) {
          const content = fs.readFileSync(fullPath, "utf-8");
          expect(
            hexColorRegex.test(content),
            `Color hexadecimal prohibido detectado en ${fullPath}`,
          ).toBe(false);
        }
      }
    }

    scanDir(registryDir);
  });
});
