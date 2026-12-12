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
│   ├── src/
│   │   ├── app/              # Pages and shared layout
│   │   ├── components/
│   │   │   ├── layout/       # Header, navigation and footer
│   │   │   ├── token/        # BAKE balance and faucet
│   │   │   └── wallet/       # Wallet connection
│   │   ├── hooks/            # Token reads and faucet transactions
│   │   └── lib/              # Configuration and shared logic
│   └── tests/                # Frontend tests
│
├── .gitignore                # Excluded files
└── README.md                 # Project overview
```

## Frontend

The frontend is built with Next.js, React, TypeScript and Tailwind CSS.

The pages share the same header, navigation and footer. Components and wallet logic are kept in separate files.

Wagmi and Viem handle the wallet connection and contract calls on Base Sepolia or local Anvil.

## Smart Contracts

Foundry is used for smart contract development and testing. Anvil is used for local blockchain testing.

| Contract      | Responsibility                           |
| ------------- | ---------------------------------------- |
| BakeToken.sol | Minting, burning, faucet and supply cap. |
| Game.sol      | Daily attempts and 24-hour cooldown.     |
