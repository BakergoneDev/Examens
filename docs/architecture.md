# Architecture

## Project Structure

```text
Examens/
├── contracts/                # Smart contract development
│   ├── src/                  # BakeToken and Game contracts
│   ├── test/                 # Token, faucet and game tests
│   └── foundry.toml          # Foundry configuration
│
├── docs/                     # Project documentation
│   ├── screenshots/          # Development screenshots
│   ├── logbook.md            # Development progress
│   ├── setup.md              # Installation and setup
│   ├── architecture.md       # Project structure
│   └── testing.md            # Tests and results
│
├── frontend/                 # Website and game
│   ├── public/
│   │   └── game/             # Basket and bread graphics
│   ├── src/
│   │   ├── app/              # Pages and shared layout
│   │   ├── components/
│   │   │   ├── game/         # Bread Catcher
│   │   │   ├── layout/       # Header, navigation and footer
│   │   │   ├── token/        # BAKE balance and faucet
│   │   │   └── wallet/       # Wallet connection
│   │   ├── hooks/            # Token reads and faucet transactions
│   │   └── lib/              # Configuration, game logic and shared functions
│   └── tests/                # Frontend tests
│
├── .gitignore                # Excluded files
└── README.md                 # Project overview
```

## Frontend

The frontend is built with Next.js, React, TypeScript and Tailwind CSS. Wagmi and Viem handle the wallet connection and contract calls on Base Sepolia or local Anvil.

| Component            | Responsibility                                |
| -------------------- | --------------------------------------------- |
| Header.tsx           | Home link, navigation and wallet controls.    |
| Navigation.tsx       | Page links and active page indicator.         |
| Footer.tsx           | Shared footer.                                |
| WalletProvider.tsx   | Wagmi and React Query setup.                  |
| WalletConnection.tsx | Wallet connection and network switching.      |
| TokenBalance.tsx     | BAKE balance.                                 |
| Faucet.tsx           | BAKE claims, cooldown and transaction status. |
| BreadCatcher.tsx     | Game display and controls (development only). |

## Smart Contracts

Foundry handles contract development and testing. Anvil runs the local blockchain.

| Contract      | Responsibility                           |
| ------------- | ---------------------------------------- |
| BakeToken.sol | Minting, burning, faucet and supply cap. |
| Game.sol      | Daily attempts and 24-hour cooldown.     |
