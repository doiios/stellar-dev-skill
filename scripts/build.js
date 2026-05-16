#!/usr/bin/env node
"use strict";

// scripts/build.js
// Concatenates all module files into llms-full.txt

import { readFileSync, writeFileSync, readdirSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

const compact = readFileSync(join(ROOT, "llms.txt"), "utf8");
const modulesDir = join(ROOT, "src/modules");
const moduleFiles = readdirSync(modulesDir).filter((f) => f.endsWith(".md"));

let full = compact + "\n\n---\n## FULL COMMUNITY MODULES\n\n";
for (const file of moduleFiles) {
  const content = readFileSync(join(modulesDir, file), "utf8");
  full += `---\n${content}\n\n`;
}

writeFileSync(join(ROOT, "llms-full.txt"), full);
console.log(`✔ Built llms-full.txt (${moduleFiles.length} modules)`);
