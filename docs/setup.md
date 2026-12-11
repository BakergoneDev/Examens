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

If Foundry is not available in Git Bash, run:

```bash
export PATH="$HOME/.foundry/bin:$PATH"
```

Check the installation:

```bash
forge --version
anvil --version
cast --version
```

## Network

| Setting | Value |
|---|---|
| Network | Base Sepolia |
| Chain ID | 84532 |
| Currency | ETH |
| RPC | https://sepolia.base.org |
| Explorer | https://sepolia.basescan.org |

## Local blockchain

From the repository root, in a separate Git Bash terminal. Repeat the PATH command above if needed:

```bash
cd contracts
anvil
```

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