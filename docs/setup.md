# Setup

## Requirements

- Git Bash (Windows)
- Node.js 24.x (24.12.0 or later)
- npm
- Foundry
- MetaMask

## Installation

From the project root:

```bash
cd frontend
npm ci
npm run dev
```

Open http://127.0.0.1:3000 in your browser.

## Foundry

If needed, run this in each new Git Bash terminal:

```bash
export PATH="$HOME/.foundry/bin:$PATH"
```

From the project root:

```bash
cd contracts
forge install --no-git OpenZeppelin/openzeppelin-contracts@v5.6.1 foundry-rs/forge-std@v1.9.7
forge test
```

## Network

| Setting | Value |
|---|---|
| Network | Base Sepolia |
| Chain ID | 84532 |
| Currency | ETH |
| RPC | https://sepolia.base.org |
| Explorer | https://sepolia.basescan.org |

Copy `frontend/.env.example` to `frontend/.env.local`. Set the chain ID and contract addresses, then restart the frontend.

## Local blockchain

Start Anvil in a separate terminal:

```bash
anvil
```

| Setting | Value |
|---|---|
| Network | Anvil |
| Chain ID | 31337 |
| RPC | http://127.0.0.1:8545 |

## Tests

From the frontend folder:

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

With the application running:

```bash
npm run test:routes
```

See [Testing](testing.md) for test results.