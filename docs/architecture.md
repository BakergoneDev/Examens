# Architecture

## Project Structure

```text
Examens/
├── contracts/                # Smart contract development
│   ├── src/                  # BakeToken, Game and GoldenBreadPass contracts
│   ├── test/                 # Token, faucet, game and NFT tests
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
│   │   ├── art/              # Pixel artwork, icons, VT323 and its licence
│   │   └── game/             # Basket, bread and TNT graphics
│   ├── src/
│   │   ├── app/              # Pages and shared layout
│   │   ├── components/
│   │   │   ├── community/    # Community statistics
│   │   │   ├── game/         # Bread Catcher
│   │   │   ├── layout/       # Header, navigation and footer
│   │   │   ├── rewards/      # Golden Bread Pass and bakery redemption
│   │   │   ├── token/        # BAKE balance, faucet and FAQ
│   │   │   └── wallet/       # Wallet connection
│   │   ├── hooks/            # Token, game and NFT contract calls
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
| ThemeToggle.tsx      | Switch and remember the selected theme.       |
| PageTitle.tsx        | Display pixel art page titles.                |
| Icon.tsx             | Reusable pixel icons.                         |
| Footer.tsx           | Shared footer.                                |
| WalletProvider.tsx   | Wagmi and React Query setup.                  |
| WalletConnection.tsx | Wallet connection and network switching.      |
| TokenBalance.tsx     | BAKE balance.                                 |
| Faucet.tsx           | BAKE claims, cooldown and transaction status. |
| BreadCatcher.tsx     | Gameplay, results, win registration and progress. |
| WinProgress.tsx      | Show recorded wins and remaining progress.    |
| GoldenBreadPass.tsx  | Progress, NFT claims, ownership and redemption status. |
| BakeryRedemption.tsx | Pass verification and bakery redemption.     |
| CommunityStats.tsx   | Official attempts, recorded wins and pass statistics. |
| FAQ.tsx              | Collapsible questions on the Token page.     |

## Smart Contracts

Foundry handles contract development and testing. Anvil runs the local blockchain.

| Contract      | Responsibility                           |
| ------------- | ---------------------------------------- |
| BakeToken.sol | Minting, burning, faucet and supply cap. |
| Game.sol      | 5 BAKE per attempt, 24-hour cooldown, wins and community counters. |
| GoldenBreadPass.sol | NFT claims, eligibility, supply limit, pass lookup, blocked transfers and one-time bakery redemption. |


### Contract Integration

BakeToken holds the faucet reserve. Players can claim 5 BAKE every 24 hours.

Players approve Game to burn 5 BAKE when starting an official attempt. Game tracks attempts, cooldowns and recorded wins.

GoldenBreadPass reads the player's wins from Game. After 10 recorded wins, the player can claim a non-transferable NFT. Only 50 passes are available.

Only the authorized bakery wallet can redeem a pass. Each pass can be redeemed once, and the player keeps the NFT after redemption.

Bread Catcher runs in the browser. The contracts enforce the game and reward restrictions but cannot verify the actual gameplay.
