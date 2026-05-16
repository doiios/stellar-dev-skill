"use strict";

import { writeFileSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import kleur from "kleur";
import ora from "ora";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = join(__dirname, "../..");

const LLMS_URL =
  "https://raw.githubusercontent.com/stellar-dev-community/stellar-dev-skill/main/llms.txt";
const LLMS_FULL_URL =
  "https://raw.githubusercontent.com/stellar-dev-community/stellar-dev-skill/main/llms-full.txt";

export async function update() {
  const spinner = ora("Fetching latest context from community repo…").start();

  try {
    const [compact, full] = await Promise.all([
      fetch(LLMS_URL).then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.text();
      }),
      fetch(LLMS_FULL_URL).then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.text();
      }),
    ]);

    writeFileSync(join(SKILL_ROOT, "llms.txt"), compact);
    writeFileSync(join(SKILL_ROOT, "llms-full.txt"), full);

    spinner.succeed(kleur.green("✔ Updated llms.txt and llms-full.txt"));
    console.log(kleur.gray("  Re-run `npx stellar-dev-skill inject` to apply updates.\n"));
  } catch (err) {
    spinner.fail(kleur.red(`✖ Update failed: ${err.message}`));
    console.log(kleur.gray("  Check your internet connection or retry later."));
    process.exit(1);
  }
}
