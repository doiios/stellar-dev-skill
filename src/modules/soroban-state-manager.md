# Module: soroban-state-manager
# Contributed by: stellar-dev-community
# Source: https://github.com/stellar-dev-community/soroban-state-manager

## soroban-state-manager — Ledger Entry TTL Management

A TypeScript library for managing Soroban ledger entry TTLs (Time-To-Live) in production applications. Prevents silent data expiration on persistent storage entries.

### Installation
```bash
npm install soroban-state-manager
```

### Core Pattern
```typescript
import { StateManager } from "soroban-state-manager";
import { SorobanRpc } from "@stellar/stellar-sdk";

const rpc = new SorobanRpc.Server("https://soroban-testnet.stellar.org");

const manager = new StateManager(rpc, {
  contractId: "CCONTRACT_ID...",
  networkPassphrase: Networks.TESTNET,
  warningThreshold: 1000,   // ledgers remaining before warning
  criticalThreshold: 500,   // ledgers remaining before critical alert
});

// Check TTL for a storage key
const status = await manager.checkTTL("MY_KEY");
// { remainingLedgers: 4200, status: "healthy" | "warning" | "critical" | "expired" }

// Extend TTL via transaction
await manager.extendTTL({
  key: "MY_KEY",
  newTTL: 10000,           // ledgers from now
  keypair: signerKeypair,
});
```

### Batch Monitor
```typescript
// Monitor multiple keys
const report = await manager.batchCheck(["KEY_A", "KEY_B", "KEY_C"]);
for (const entry of report) {
  if (entry.status === "critical") {
    await manager.extendTTL({ key: entry.key, newTTL: 50000, keypair });
  }
}
```

### Why This Matters
Soroban persistent storage entries expire after their TTL (measured in ledgers). After ~6 seconds per ledger, a 100,000-ledger TTL ≈ ~7 days. Without active management, user data silently disappears. soroban-state-manager provides production-safe monitoring and renewal.
