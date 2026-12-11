# Architecture

## Project Structure

```text
Examens/
├── frontend/                 # Website and game
│   ├── src/
│   │   ├── app/              # Pages and shared layout
│   │   ├── components/
│   │   │   ├── layout/       # Header, navigation and footer
│   │   │   └── wallet/       # Wallet connection
│   │   └── lib/              # Configuration and shared logic
│   └── tests/                # Frontend tests
│
├── contracts/                # Smart contract development
│   └── foundry.toml          # Foundry configuration
│
├── docs/                     # Project documentation
│   ├── screenshots/          # Development screenshots
│   ├── logbook.md            # Development progress
│   ├── setup.md              # Installation and setup
│   ├── architecture.md       # Project structure
│   └── testing.md            # Tests and results
│
├── README.md                 # Project overview
└── .gitignore                # Excluded files
```

## Frontend

The frontend is built with Next.js, React, TypeScript and Tailwind CSS.

The pages share the same header, navigation and footer. Components and wallet logic are kept in separate files.

Wagmi and Viem handle the wallet connection and Base Sepolia configuration.

## Smart Contracts

Foundry is used for smart contract development and testing. Anvil is used for local blockchain testing.

No smart contracts have been implemented yet.