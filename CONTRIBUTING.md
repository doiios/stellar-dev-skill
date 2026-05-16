# Contributing to stellar-dev-skill

`stellar-dev-skill` is a community-maintained AI context pack for the Stellar ecosystem. Every Wave maintainer, SDK author, and Stellar developer is welcome to contribute.

## Ways to Contribute

### 1. Add a Community Module (most impactful)

If you maintain a Stellar library, adding a module means every developer using `stellar-dev-skill` gets your documentation injected into their AI coding assistant automatically.

**Steps:**
1. Copy `src/modules/_template.md` to `src/modules/your-library-name.md`
2. Fill in the template — focus on working code examples, not prose
3. Run `node scripts/validate.js` to check your file
4. Run `node scripts/build.js` to verify the full build
5. Open a PR — use the "Contribute a Community Module" PR template

**Module requirements:**
- Must start with `# Module:`, `# Contributed by:`, and `# Source:` headers
- At least one complete, working code example
- Specific to Stellar / Soroban ecosystem use

### 2. Fix Incorrect Core Context

The core `llms.txt` covers JS SDK v13, Soroban, x402, MPP, Freighter, SEPs, and testnet setup. If any example is wrong or outdated:

1. Open a bug report issue
2. Edit `llms.txt` directly
3. Open a PR

### 3. Add Error Codes

Found a Stellar or Soroban error not in the error table? Add a row with: error code, cause, fix.

### 4. Improve CLI

The CLI (`src/cli/`) is TypeScript-compatible Node.js. PRs welcome for:
- New tool targets (Zed, Windsurf, etc.)
- `--dry-run` mode
- Automatic version checking

## Development Setup

```bash
git clone https://github.com/stellar-dev-community/stellar-dev-skill
cd stellar-dev-skill
npm install

# Validate everything
node scripts/validate.js

# Build the full context file
node scripts/build.js

# Try the CLI
node src/cli/index.js list
node src/cli/index.js inject --tool claude
```

## Module File Format

```markdown
# Module: library-name
# Contributed by: github-username
# Source: https://github.com/org/repo
# Version: x.y.z

## library-name — One-line description

Short explanation of what problem this solves.

### Installation
\`\`\`bash
npm install library-name
\`\`\`

### Quick Start
\`\`\`typescript
// Working example
\`\`\`

### Key Patterns
...

### Common Errors
...
```

## Code of Conduct

Be respectful. Contributions are reviewed within 5 business days. We maintain a bias toward accepting ecosystem modules — the more libraries contribute, the more valuable the skill becomes for everyone.
