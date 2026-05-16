# Module: stellar-bridge
# Contributed by: stellar-dev-community
# Source: https://github.com/stellar-dev-community/stellar-bridge

## @stellar-bridge/sdk — Cross-Chain Bridge Patterns

TypeScript SDK wrapping Squid Router v2 for cross-chain swaps targeting Stellar/Soroban.

### Installation
```bash
npm install @stellar-bridge/sdk
```

### Basic Cross-Chain Swap
```typescript
import { StellarBridgeClient } from "@stellar-bridge/sdk";

const client = new StellarBridgeClient({
  squidApiUrl: "https://apiplus.squidrouter.com",
  integratorId: "your-integrator-id",
});

// Get quote: ETH (Ethereum) → XLM (Stellar)
const quote = await client.getQuote({
  fromChain: "ethereum",
  fromToken: "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE",  // native ETH
  fromAmount: "1000000000000000000",  // 1 ETH in wei
  toChain: "stellar",
  toToken: "XLM",
  toAddress: stellarPublicKey,
});

// Execute the route
const tx = await client.executeRoute(quote.route, evmSigner);
```

### Verify on Stellar Side (Soroban Contract)
```typescript
// The bridge-registry contract exposes verify_tx()
import { Contract, nativeToScVal } from "@stellar/stellar-sdk";

const registry = new Contract("CBRIDGE_REGISTRY_CONTRACT_ID");
const tx = buildSorobanTx(account, registry.call(
  "verify_tx",
  nativeToScVal(bridgeTxHash, { type: "string" })
));
// Returns: { verified: bool, amount: i128, fromChain: string }
```
