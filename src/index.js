"use strict";

// stellar-dev-skill — programmatic API
// Use this if you're building tools that consume the context pack

import { readFileSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

/**
 * Returns the compact llms.txt context string.
 */
export function getContext() {
  return readFileSync(join(ROOT, "llms.txt"), "utf8");
}

/**
 * Returns the full extended llms-full.txt context string.
 */
export function getFullContext() {
  return readFileSync(join(ROOT, "llms-full.txt"), "utf8");
}

/**
 * Returns a specific community module's content by name.
 * @param {string} name - Module name (without .md extension)
 */
export function getModule(name) {
  const p = join(ROOT, "src/modules", `${name}.md`);
  return readFileSync(p, "utf8");
}
