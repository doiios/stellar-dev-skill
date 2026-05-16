#!/usr/bin/env node
"use strict";

import { program } from "commander";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { inject } from "./inject.js";
import { list } from "./list.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(join(__dirname, "../../package.json"), "utf8"));

program
  .name("stellar-dev-skill")
  .description("Inject Stellar ecosystem context into your AI coding assistant")
  .version(pkg.version);

program
  .command("inject")
  .description("Inject stellar-dev-skill context into your AI tool config")
  .option("-t, --tool <tool>", "Target tool: claude | cursor | codex | auto", "auto")
  .option("-m, --modules <modules>", "Comma-separated module names to include (e.g. soroban,x402)")
  .option("--full", "Use full llms-full.txt instead of the compact llms.txt")
  .action(inject);

program
  .command("list")
  .description("List available context modules")
  .action(list);

program
  .command("update")
  .description("Pull the latest llms.txt from the community repo")
  .action(async () => {
    const { update } = await import("./update.js");
    update();
  });

program.parse();
