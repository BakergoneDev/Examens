# Setup

BakePass runs locally using the smart contracts already deployed on Base Sepolia.

## Requirements

- Git
- Node.js 24.x (minimum 24.12.0)
- npm
- MetaMask for wallet features

## Installation

Clone the repository and install the dependencies.

```bash
git clone https://github.com/BakergoneDev/Examens.git
cd Examens/frontend
npm ci
```

Create a `.env.local` file inside the `frontend` folder with the following values.

```env
NEXT_PUBLIC_CHAIN_ID=84532
NEXT_PUBLIC_BAKE_TOKEN_ADDRESS=0x2a4459edbeeC5339b61bd1D66Ff78B2Ac92A1695
NEXT_PUBLIC_GAME_ADDRESS=0xd158f17dE2Cf9c5ac882Fa24482688Dc92Be56e4
NEXT_PUBLIC_GOLDEN_BREAD_PASS_ADDRESS=0xFC08a0Ece464523e26f89591D1D423134731f14F
```

Start the development server.

```bash
npm run dev
```

Open http://127.0.0.1:3000 in your browser.

## Network

Connect MetaMask to Base Sepolia. Transactions require test ETH for network fees.

| Setting | Value |
|---|---|
| Network | Base Sepolia |
| Chain ID | 84532 |
| Currency | ETH |
| RPC | https://sepolia.base.org |
| Explorer | https://sepolia.basescan.org |

## Frontend Tests

From the `frontend` folder, run the following commands.

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

To test the routes, keep the development server running and open a second terminal in the `frontend` folder.

```bash
npm run test:routes
```

## Smart Contract Tests

Foundry is required to run the smart contract tests.

From the project root, run the following commands.

```bash
cd contracts
forge install --no-git OpenZeppelin/openzeppelin-contracts@v5.6.1 foundry-rs/forge-std@v1.9.7
forge test
```

See [Testing](testing.md) for test results.