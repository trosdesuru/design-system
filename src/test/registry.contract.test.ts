import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { RegistryManifestSchema as DirectRegistryManifestSchema } from "@/registry/schema";
import {
  parseRegistryManifestSafe,
  RegistryManifestSchema,
  type RegistryManifest,
} from "@/entities/registry/schema";
import { COMPONENT_CATALOG, INTERACTIVE_RENDERERS } from "@/entities/component";
import { getDictionary, SUPPORTED_LOCALES } from "@/shared/i18n";

const ROOT_DIR = process.cwd();
const REGISTRY_JSON_PATH = path.join(ROOT_DIR, "registry.json");
const REGISTRY_SRC_DIR = path.join(ROOT_DIR, "src", "registry");
const PUBLIC_R_DIR = path.join(ROOT_DIR, "public", "r");

const UI_LAYER_DIRS = ["atoms", "molecules", "organisms", "templates"] as const;

function readRegistryManifest(): RegistryManifest {
  const raw = fs.readFileSync(REGISTRY_JSON_PATH, "utf-8");
  const parsed: unknown = JSON.parse(raw);
  return RegistryManifestSchema.parse(parsed);
}

function collectRegistryComponentFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectRegistryComponentFiles(fullPath));
    } else if (
      entry.isFile() &&
      entry.name.endsWith(".tsx") &&
      !entry.name.endsWith(".test.tsx")
    ) {
      files.push(path.relative(ROOT_DIR, fullPath).split(path.sep).join("/"));
    }
  }

  return files;
}

describe("Contrato Zero Trust y Sincronización Bidireccional del Registry", () => {
  it("unifica el esquema Zod en registry y entities y valida registry.json", () => {
    expect(RegistryManifestSchema).toBe(DirectRegistryManifestSchema);

    const raw = fs.readFileSync(REGISTRY_JSON_PATH, "utf-8");
    const parsed: unknown = JSON.parse(raw);
    const safeResult = parseRegistryManifestSafe(parsed);

    expect(safeResult.success).toBe(true);
    expect(safeResult.data?.items.length).toBeGreaterThan(0);
  });

  it("sincroniza bidireccionalmente registry.json (registry:ui), COMPONENT_CATALOG, previews y diccionarios i18n", () => {
    const manifest = readRegistryManifest();

    const registryUiNames = manifest.items
      .filter((item) => item.type === "registry:ui")
      .map((item) => item.name)
      .sort();

    const catalogSlugs = COMPONENT_CATALOG.map((doc) => doc.slug).sort();

    // Dirección 1 y 2: registry:ui <-> COMPONENT_CATALOG
    expect(registryUiNames).toEqual(catalogSlugs);

    // Cada componente del catálogo tiene vista previa interactiva en el playground
    for (const slug of catalogSlugs) {
      expect(
        typeof INTERACTIVE_RENDERERS[slug],
        `Falta renderizador interactivo para "${slug}"`,
      ).toBe("function");
    }

    // Cada idioma en src/shared/i18n/ cubre exactamente los mismos slugs
    for (const locale of SUPPORTED_LOCALES) {
      const dictSlugs = Object.keys(
        getDictionary(locale).catalogDescriptions,
      ).sort();
      expect(dictSlugs).toEqual(catalogSlugs);
    }
  });

  it("sincroniza bidireccionalmente registry.json con los archivos fuente de src/registry/", () => {
    const manifest = readRegistryManifest();

    const declaredPaths = new Set<string>();
    for (const item of manifest.items) {
      for (const file of item.files) {
        const absolutePath = path.join(ROOT_DIR, file.path);
        expect(
          fs.existsSync(absolutePath),
          `Archivo declarado en registry.json no existe en disco: ${file.path}`,
        ).toBe(true);
        declaredPaths.add(file.path);
      }
    }

    // Ningún archivo .tsx de componente en src/registry/{atoms,molecules,organisms,templates} puede quedar huérfano
    const sourceFilesOnDisk = UI_LAYER_DIRS.flatMap((layer) =>
      collectRegistryComponentFiles(path.join(REGISTRY_SRC_DIR, layer)),
    );

    for (const relativeFilePath of sourceFilesOnDisk) {
      expect(
        declaredPaths.has(relativeFilePath),
        `Archivo fuente no registrado en registry.json: ${relativeFilePath}`,
      ).toBe(true);
    }
  });

  it("sincroniza bidireccionalmente registry.json con los componentes compilados en public/r/*.json", (context) => {
    if (!fs.existsSync(PUBLIC_R_DIR)) {
      context.skip();
      return;
    }

    const manifest = readRegistryManifest();
    const manifestByName = new Map(
      manifest.items.map((item) => [item.name, item]),
    );

    // Dirección 1: cada ítem de registry.json tiene su JSON compilado válido
    for (const item of manifest.items) {
      const artifactPath = path.join(PUBLIC_R_DIR, `${item.name}.json`);
      expect(
        fs.existsSync(artifactPath),
        `Falta artefacto compilado: public/r/${item.name}.json`,
      ).toBe(true);

      const artifactRaw = fs.readFileSync(artifactPath, "utf-8");
      const artifactJson = JSON.parse(artifactRaw) as {
        name?: string;
        type?: string;
      };
      expect(artifactJson.name).toBe(item.name);
      expect(artifactJson.type).toBe(item.type);
    }

    // Dirección 2: no existen JSON huérfanos en public/r/ fuera de registry.json
    const compiledJsonFiles = fs
      .readdirSync(PUBLIC_R_DIR)
      .filter((file) => file.endsWith(".json") && file !== "registry.json");

    for (const fileName of compiledJsonFiles) {
      const itemName = fileName.replace(/\.json$/, "");
      expect(
        manifestByName.has(itemName),
        `Artefacto huérfano en public/r/${fileName} sin entrada en registry.json`,
      ).toBe(true);
    }
  });
});
