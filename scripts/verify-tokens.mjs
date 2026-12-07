import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const themeCss = fs.readFileSync(
  path.join(root, "src", "registry", "tokens", "theme.css"),
  "utf8",
);
const dataTs = fs.readFileSync(
  path.join(root, "src", "entities", "token", "model", "three-tier-tokens.data.ts"),
  "utf8",
);

const cssVarMatches = [...dataTs.matchAll(/cssVar:\s*"(--[a-z0-9-]+)"/g)].map(
  (m) => m[1],
);

const missing = cssVarMatches.filter((varName) => !themeCss.includes(`${varName}:`));
if (missing.length > 0) {
  console.error("Tokens desincronizados respecto a theme.css:", missing);
  process.exit(1);
}

console.log(`✅ verify-tokens: ${cssVarMatches.length} tokens de 3 niveles verificados contra theme.css.`);
