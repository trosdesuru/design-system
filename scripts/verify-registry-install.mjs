import { execFileSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";

const ROOT_DIR = process.cwd();
const PUBLIC_R_DIR = path.join(ROOT_DIR, "public", "r");
const REGISTRY_JSON_PATH = path.join(ROOT_DIR, "registry.json");
const ROOT_PACKAGE_JSON_PATH = path.join(ROOT_DIR, "package.json");

function loadRegistryTargets() {
  const manifest = JSON.parse(fs.readFileSync(REGISTRY_JSON_PATH, "utf-8"));
  const homepage =
    typeof manifest.homepage === "string"
      ? manifest.homepage.replace(/\/$/, "")
      : "https://designsystemcn.vercel.app";
  const itemNames = manifest.items.map((item) => item.name);
  const expectedFiles = manifest.items.flatMap((item) =>
    item.files.map((file) => file.path),
  );
  return { homepage, itemNames, expectedFiles };
}

function createStaticRegistryServer(directory, remoteBaseUrl) {
  return new Promise((resolve, reject) => {
    let localBaseUrl = "";

    const server = http.createServer((req, res) => {
      const requestUrl = new URL(req.url ?? "/", "http://127.0.0.1");
      const relativePath = requestUrl.pathname.replace(/^\/r\//, "");
      const safeFile = path.basename(relativePath);
      const filePath = path.join(directory, safeFile);

      if (!safeFile.endsWith(".json") || !fs.existsSync(filePath)) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({ error: "Not found", path: requestUrl.pathname }),
        );
        return;
      }

      const rawContent = fs.readFileSync(filePath, "utf-8");
      const content =
        remoteBaseUrl && localBaseUrl
          ? rawContent.replaceAll(`${remoteBaseUrl}/r/`, `${localBaseUrl}/r/`)
          : rawContent;

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(content);
    });

    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        reject(new Error("No se pudo resolver el puerto del servidor E2E"));
        return;
      }
      localBaseUrl = `http://127.0.0.1:${address.port}`;
      resolve({ server, port: address.port });
    });
  });
}

function scaffoldConsumerProject(tempDir) {
  fs.mkdirSync(path.join(tempDir, "src", "app"), { recursive: true });

  const rootPkg = JSON.parse(fs.readFileSync(ROOT_PACKAGE_JSON_PATH, "utf-8"));

  fs.writeFileSync(
    path.join(tempDir, "package.json"),
    JSON.stringify(
      {
        name: "consumer-app-e2e",
        private: true,
        version: "0.0.0",
        dependencies: rootPkg.dependencies ?? {},
        devDependencies: rootPkg.devDependencies ?? {},
      },
      null,
      2,
    ),
  );

  fs.writeFileSync(
    path.join(tempDir, "package-lock.json"),
    JSON.stringify(
      {
        name: "consumer-app-e2e",
        version: "0.0.0",
        lockfileVersion: 3,
        requires: true,
        packages: {},
      },
      null,
      2,
    ),
  );

  fs.writeFileSync(
    path.join(tempDir, "tsconfig.json"),
    JSON.stringify(
      {
        compilerOptions: {
          target: "ES2022",
          lib: ["dom", "dom.iterable", "esnext"],
          strict: true,
          noEmit: true,
          module: "esnext",
          moduleResolution: "bundler",
          jsx: "react-jsx",
          skipLibCheck: true,
          paths: {
            "@/*": ["./src/*"],
          },
        },
        include: ["src/**/*.ts", "src/**/*.tsx"],
      },
      null,
      2,
    ),
  );

  fs.writeFileSync(
    path.join(tempDir, "src", "app", "globals.css"),
    '@import "tailwindcss";\n',
  );

  fs.writeFileSync(
    path.join(tempDir, "components.json"),
    JSON.stringify(
      {
        $schema: "https://ui.shadcn.com/schema.json",
        style: "new-york",
        rsc: true,
        tsx: true,
        tailwind: {
          config: "",
          css: "src/app/globals.css",
          baseColor: "neutral",
          cssVariables: true,
        },
        aliases: {
          components: "@/components",
          utils: "@/registry/lib/cn",
          ui: "@/registry",
          lib: "@/registry/lib",
        },
      },
      null,
      2,
    ),
  );

  fs.symlinkSync(
    path.join(ROOT_DIR, "node_modules"),
    path.join(tempDir, "node_modules"),
    "dir",
  );
}

async function run() {
  if (!fs.existsSync(PUBLIC_R_DIR)) {
    throw new Error(
      "public/r no existe. Ejecuta `npm run build:registry` antes de la verificación E2E.",
    );
  }

  const { homepage, itemNames, expectedFiles } = loadRegistryTargets();
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "designsystemcn-e2e-"));
  const { server, port } = await createStaticRegistryServer(
    PUBLIC_R_DIR,
    homepage,
  );

  try {
    scaffoldConsumerProject(tempDir);

    const shadcnBin = path.join(ROOT_DIR, "node_modules", ".bin", "shadcn");
    const urls = itemNames.map(
      (item) => `http://127.0.0.1:${port}/r/${item}.json`,
    );

    console.log(
      `[E2E] Instalando ${itemNames.length} artefactos desde http://127.0.0.1:${port}/r ...`,
    );

    execFileSync(shadcnBin, ["add", ...urls, "--yes", "--overwrite"], {
      cwd: tempDir,
      stdio: ["ignore", "inherit", "inherit"],
      timeout: 30_000,
      env: {
        ...process.env,
        CI: "true",
      },
    });

    for (const relPath of expectedFiles) {
      const fullPath = path.join(tempDir, relPath);
      if (!fs.existsSync(fullPath)) {
        throw new Error(`El artefacto esperado no fue instalado: ${relPath}`);
      }
    }

    const tscBin = path.join(ROOT_DIR, "node_modules", ".bin", "tsc");
    console.log(
      "[E2E] Validando compilación TypeScript estricta en consumidor...",
    );
    execFileSync(
      tscBin,
      ["--noEmit", "-p", path.join(tempDir, "tsconfig.json")],
      {
        cwd: tempDir,
        stdio: ["ignore", "inherit", "inherit"],
        timeout: 30_000,
      },
    );

    console.log("[E2E] Verificación completada con éxito.");
  } finally {
    server.close();
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

try {
  await run();
} catch (error) {
  console.error(
    "[E2E] Fallo en verificación de instalación del registry:",
    error,
  );
  process.exit(1);
}
