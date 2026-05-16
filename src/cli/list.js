"use strict";

import { readdirSync, existsSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import kleur from "kleur";

const __dirname = dirname(fileURLToPath(import.meta.url));
const MODULES_DIR = join(__dirname, "../modules");

export function list() {
  console.log(kleur.bold().cyan("\n📦 stellar-dev-skill — Available Modules\n"));

  const coreModules = [
    { name: "core", description: "JS SDK v13, Keypair, Transactions, Assets" },
    { name: "soroban", description: "Contract invocation, ScVal, simulation, deployment" },
    { name: "x402", description: "HTTP 402 payment protocol — client & server" },
    { name: "mpp", description: "Multi-party payment patterns" },
    { name: "freighter", description: "Freighter wallet connection & signing" },
    { name: "testnet", description: "Friendbot, CLI setup, network config" },
    { name: "seps", description: "SEP-1, SEP-10, SEP-24 implementations" },
    { name: "errors", description: "Common error codes and fixes" },
  ];

  console.log(kleur.bold("Core modules (always included in llms.txt):"));
  for (const m of coreModules) {
    console.log(`  ${kleur.green("●")} ${kleur.white(m.name.padEnd(16))} ${kleur.gray(m.description)}`);
  }

  console.log(kleur.bold("\nCommunity modules (use --modules flag):"));

  if (existsSync(MODULES_DIR)) {
    const files = readdirSync(MODULES_DIR).filter((f) => f.endsWith(".md"));
    if (files.length === 0) {
      console.log(kleur.gray("  No community modules installed yet."));
    }
    for (const f of files) {
      const name = f.replace(".md", "");
      console.log(`  ${kleur.yellow("◆")} ${kleur.white(name)}`);
    }
  }

  console.log(
    kleur.gray(
      "\n  Add a module:  npx stellar-dev-skill inject --modules soroban-state-manager,stellar-bridge"
    )
  );
  console.log(
    kleur.gray(
      "  Contribute:    https://github.com/stellar-dev-community/stellar-dev-skill/blob/main/CONTRIBUTING.md\n"
    )
  );
}
