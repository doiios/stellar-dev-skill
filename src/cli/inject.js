"use strict";

import { existsSync, readFileSync, writeFileSync, mkdirSync } from "fs";
import { join, resolve } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import kleur from "kleur";
import ora from "ora";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = join(__dirname, "../..");

function getLlmsContent(full, modules) {
  let content = readFileSync(join(SKILL_ROOT, full ? "llms-full.txt" : "llms.txt"), "utf8");

  if (modules) {
    const selected = modules.split(",").map((m) => m.trim());
    const extras = [];
    for (const mod of selected) {
      const modPath = join(SKILL_ROOT, "src/modules", `${mod}.md`);
      if (existsSync(modPath)) {
        extras.push(readFileSync(modPath, "utf8"));
      } else {
        console.warn(kleur.yellow(`  ⚠ Module "${mod}" not found — skipping`));
      }
    }
    if (extras.length) {
      content += "\n\n---\n## ADDITIONAL MODULES\n\n" + extras.join("\n\n---\n\n");
    }
  }

  return content;
}

function detectTool() {
  if (existsSync(resolve("CLAUDE.md"))) return "claude";
  if (existsSync(resolve(".cursorrules"))) return "cursor";
  if (existsSync(resolve(".opencode"))) return "opencode";
  return "claude"; // default
}

export async function inject(options) {
  const spinner = ora("Preparing stellar-dev-skill context…").start();

  const tool = options.tool === "auto" ? detectTool() : options.tool;
  const content = getLlmsContent(options.full, options.modules);

  spinner.succeed(`Tool detected: ${kleur.cyan(tool)}`);

  try {
    switch (tool) {
      case "claude": {
        const target = resolve("CLAUDE.md");
        let existing = existsSync(target) ? readFileSync(target, "utf8") : "";
        const marker = "<!-- stellar-dev-skill:start -->";
        const endMarker = "<!-- stellar-dev-skill:end -->";

        if (existing.includes(marker)) {
          // Replace existing block
          existing = existing.replace(
            new RegExp(`${marker}[\\s\\S]*?${endMarker}`, "g"),
            `${marker}\n${content}\n${endMarker}`
          );
          writeFileSync(target, existing);
        } else {
          writeFileSync(target, `${existing}\n\n${marker}\n${content}\n${endMarker}\n`);
        }
        console.log(kleur.green(`✔ Injected into ${target}`));
        console.log(kleur.gray(`  Claude Code will pick this up automatically.`));
        break;
      }

      case "cursor": {
        const target = resolve(".cursorrules");
        let existing = existsSync(target) ? readFileSync(target, "utf8") : "";
        const block = `\n# === stellar-dev-skill ===\n${content}\n# === /stellar-dev-skill ===\n`;
        if (existing.includes("# === stellar-dev-skill ===")) {
          existing = existing.replace(
            /# === stellar-dev-skill ===[\s\S]*?# === \/stellar-dev-skill ===/g,
            block.trim()
          );
          writeFileSync(target, existing);
        } else {
          writeFileSync(target, existing + block);
        }
        console.log(kleur.green(`✔ Injected into ${target}`));
        break;
      }

      case "codex": {
        const dir = resolve(".codex");
        if (!existsSync(dir)) mkdirSync(dir);
        writeFileSync(join(dir, "stellar.md"), content);
        console.log(kleur.green(`✔ Written to .codex/stellar.md`));
        console.log(kleur.gray(`  Add this file to your Codex project context.`));
        break;
      }

      default:
        writeFileSync(resolve("stellar-context.md"), content);
        console.log(kleur.green(`✔ Written to stellar-context.md`));
        console.log(kleur.gray(`  Include this file in your AI tool's context.`));
    }

    console.log(kleur.bold().green("\n🚀 stellar-dev-skill injected successfully!"));
    console.log(
      kleur.gray(
        `  Version: 1.0.0 | Update with: npx stellar-dev-skill update\n`
      )
    );
  } catch (err) {
    console.error(kleur.red(`✖ Injection failed: ${err.message}`));
    process.exit(1);
  }
}
