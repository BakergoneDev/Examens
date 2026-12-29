# BakePass

BakePass is a Web3 bakery game and NFT loyalty prototype that I built as my final project in the Blockchain Developer programme.

Each wallet can claim 5 BAKE and play one official game of Bread Catcher every 24 hours. Starting the game burns 5 BAKE. Catch at least 15 loaves and survive 60 seconds without hitting TNT.

After 10 recorded wins, players can claim a Golden Bread Pass. Only 50 passes are available. Each wallet can claim one non-transferable pass, which the bakery can redeem once.

Testnet only. No actual bread or financial value.

## Live Demo

[Play BakePass](https://bakepass.vercel.app/)

Network: Base Sepolia

## Smart Contracts

Deployed and verified on Base Sepolia.

| Contract | BaseScan |
| --- | --- |
| BakeToken | [0x2a4459edbeeC5339b61bd1D66Ff78B2Ac92A1695](https://sepolia.basescan.org/address/0x2a4459edbeeC5339b61bd1D66Ff78B2Ac92A1695#code) |
| Game | [0xd158f17dE2Cf9c5ac882Fa24482688Dc92Be56e4](https://sepolia.basescan.org/address/0xd158f17dE2Cf9c5ac882Fa24482688Dc92Be56e4#code) |
| GoldenBreadPass | [0xFC08a0Ece464523e26f89591D1D423134731f14F](https://sepolia.basescan.org/address/0xFC08a0Ece464523e26f89591D1D423134731f14F#code) |

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Wagmi & Viem
- Solidity + OpenZeppelin
- Foundry
- Base Sepolia

## Documentation

- [Logbook](docs/logbook.md)
- [Setup](docs/setup.md)
- [Architecture](docs/architecture.md)
- [Testing](docs/testing.md)