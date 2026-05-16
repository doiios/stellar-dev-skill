#!/usr/bin/env node
"use strict";

// scripts/validate.js
// Validates that module files follow the required format

import { readFileSync, readdirSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const modulesDir = join(ROOT, "src/modules");

let errors = 0;

function check(name, content) {
  if (!content.includes("# Module:")) {
    console.error(`✖ ${name}: missing "# Module:" header`);
    errors++;
  }
  if (!content.includes("```")) {
    console.warn(`⚠ ${name}: no code examples found`);
  }
}

// Check llms.txt
const llms = readFileSync(join(ROOT, "llms.txt"), "utf8");
if (!llms.includes("## STELLAR NETWORK OVERVIEW")) {
  console.error("✖ llms.txt: missing STELLAR NETWORK OVERVIEW section");
  errors++;
}

// Check modules
const files = readdirSync(modulesDir).filter((f) => f.endsWith(".md"));
for (const f of files) {
  const content = readFileSync(join(modulesDir, f), "utf8");
  check(f, content);
}

if (errors > 0) {
  console.error(`\n✖ Validation failed with ${errors} error(s)`);
  process.exit(1);
} else {
  console.log(`✔ All ${files.length + 1} files validated successfully`);
}
