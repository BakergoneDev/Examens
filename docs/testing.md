# Testing

## Issue #1 – December 10, 2026

### Automated tests

| Test | Result |
| --- | --- |
| Wallet error handling | 8/8 passed |
| Development route tests | 7/7 passed |
| Production route tests | 7/7 passed |
| ESLint | Passed |
| TypeScript | Passed |
| Production build | Passed |

### Manual tests

| Test | Result |
| --- | --- |
| Wallet connection | Passed |
| Wallet disconnection | Passed |
| Rejected wallet request | Passed |
| Switch to Base Sepolia | Passed |
| Reload while connected | Passed |
| Navigation | Passed |
| Navigation while connected | Passed |
| Responsive layout | Passed |
| Keyboard navigation | Passed |


### Foundry

| Test | Result |
| --- | --- |
| Foundry configuration | Passed |
| Base Sepolia connection | Passed |
| Local Anvil startup | Passed |
| Local RPC connection | Passed |


### Screenshots

- [Desktop](screenshots/issue-1/issue-1-home-desktop.jpg)
- [Mobile](screenshots/issue-1/issue-1-home-mobile.jpg)

## Issue #2 – December 11, 2026

### Automated tests

| Test | Result |
| --- | --- |
| Foundry token and faucet tests | 18/18 passed |
| Frontend unit tests | 10/10 passed |
| Local Anvil integration (claim and cooldown) | 1/1 passed |
| Development route tests | 7/7 passed |
| Production route tests | 7/7 passed |
| ESLint, TypeScript and production build | Passed |

### Manual tests

| Manual test on local Anvil (Firefox + MetaMask) | Result |
| --- | --- |
| Reject a faucet claim and keep the balance at 0 BAKE | Passed |
| Claim 5 BAKE and show the next claim time | Passed |
| Reload and keep the balance, next claim time and disabled claim button | Passed |

If the transaction receipt stays unavailable, the claim button stays disabled while the page is open.

### Screenshots

- [Rejected claim](screenshots/issue-02/faucet-rejected.png)
- [Confirmed claim](screenshots/issue-02/faucet-claimed.png)
- [After reload](screenshots/issue-02/faucet-after-reload.png)
- [All Issue #2 screenshots](screenshots/issue-02/)

## Issue #3 – December 12, 2026

### Automated tests

| Test | Result |
| --- | --- |
| Foundry game tests | 8/8 passed |
| Existing token and faucet tests | 18/18 passed |
| Frontend unit tests | 10/10 passed |
| Local Anvil integration (faucet and game) | Passed |
| Development route tests | 7/7 passed |
| Production route tests | 7/7 passed |
| ESLint, TypeScript and production build | Passed |

## Issue #4 – December 14, 2026

### Automated tests

| Test | Result |
| --- | --- |
| Basket stays within the game area | Passed |
| Caught bread gives one point | Passed |
| Missed bread gives no points | Passed |

All existing tests, ESLint, TypeScript and production build passed.

### Manual tests

| Test | Result |
| --- | --- |
| Keyboard controls and scoring | Passed |
| Random bread positions and intervals | Passed |
| Mobile touch controls (browser simulation only) | Passed |

## Issue #5 – December 15, 2026

### Automated tests

| Test | Result |
| --- | --- |
| Lose with 14 points after 60 seconds | Passed |
| Win with 15 points only when time runs out | Passed |
| Hitting TNT ends the game immediately | Passed |
| Fall speed increases every 15 seconds | Passed |

All existing tests, ESLint, TypeScript and production build passed.

### Manual tests

| Manual test on local Anvil (Firefox + MetaMask) | Result |
| --- | --- |
| Approve 5 BAKE and start the game | Passed |
| Verify the 5 BAKE burn and 24-hour cooldown | Passed |
| Game over after hitting TNT with 18 points and 27 seconds left | Passed |

## Issue #6 – December 16, 2026

### Automated tests

| Test | Result |
| --- | --- |
| Individual wins and community counters | Passed |
| Reject early wins and wins without an attempt | Passed |
| Reject duplicate wins | Passed |
| Keep previous wins after a new attempt | Passed |

All existing tests, ESLint, TypeScript and production build passed.

Local Anvil and browser tests confirmed that rejected transactions
did not register a win and previous wins remained after a loss.

### Manual tests

| Manual test on local Anvil (Firefox + MetaMask) | Result |
| --- | --- |
| Record a win with 32 points | Passed |
| Reload and keep the recorded win | Passed |

TNT was temporarily reduced to 5% for manual testing.

## Issue #7 – December 17, 2026

### Automated tests

| Test | Result |
| --- | --- |
| Reject claims at 9 wins and allow claims at 10 | Passed |
| Allow one pass per wallet | Passed |
| Allow 50 passes and reject the 51st | Passed |
| Block NFT transfers | Passed |

All existing tests, ESLint, TypeScript and production build passed.

Local Anvil testing confirmed that the correct wallet received the pass after 10 wins. Duplicate claims and transfers were rejected, and `totalClaimed` remained at 1.

## Issue #8 – December 18, 2026

### Automated tests

| Test | Result |
| --- | --- |
| Redeem a pass and retain ownership | Passed |
| Reject unauthorized redemption | Passed |
| Reject invalid token IDs | Passed |
| Reject duplicate redemption | Passed |

All existing tests, ESLint, TypeScript and production build passed.

Local Anvil testing confirmed that only the bakery wallet could redeem a valid pass once. The player kept the NFT and could not claim another one. `totalClaimed` remained at 1.

## Issue #9 – December 20, 2026

### Automated tests

The new `passOf` assertions extend the existing Foundry tests.

| Test | Result |
| --- | --- |
| Return zero before claiming a pass | Passed |
| Assign the correct pass ID to each wallet | Passed |
| Keep the pass ID after redemption | Passed |

All 63 existing tests, ESLint, TypeScript and production build passed.

Local Anvil and browser tests confirmed claim eligibility, sold-out handling, wallet switching, rejected transactions and network errors. The bakery could verify newly claimed passes without reloading the page.

### Manual tests

| Manual test on local Anvil (Firefox + MetaMask) | Result |
| --- | --- |
| Claim a pass with 10 registered wins | Passed |
| Verify ownership and remaining supply | Passed |
| Switch accounts and redeem the pass | Passed |
| Confirm redemption and retained ownership | Passed |

## Issue #10 – December 22, 2026

### Automated tests

All 63 existing tests, ESLint, TypeScript and production build passed.

### Browser tests

| Test on local Anvil | Result |
| --- | --- |
| All six pages and navigation links | Passed |
| Home buttons and page content | Passed |
| Token information and contract addresses | Passed |
| Expand and collapse all five FAQ questions | Passed |
| Community statistics without a connected wallet | Passed |
| Unavailable blockchain data and recovery | Passed |
| Roadmap content and future ideas | Passed |
| Bakery and Rewards functionality | Passed |

Community matched the contract values on Anvil. The test accounts recorded 11 attempts, 10 wins, 1 claimed pass and 49 remaining passes.

Desktop and mobile layouts were checked using browser simulation. BaseScan link generation was verified separately.

## Issue #11 – December 25, 2026

### Automated tests

All 63 existing tests, ESLint, TypeScript and production build passed.

### Browser tests

| Test on local Anvil | Result |
| --- | --- |
| All six pages in light and dark mode | Passed |
| VT323 and page layouts at 320, 390, 1024, 1366 and 1920 px | Passed |
| Navigation labels on one line, including Community at 320 px | Passed |
| Wallet connection, disconnection and network switching | Passed |
| Rejected requests and error messages | Passed |
| Faucet, cooldown and 5 BAKE burn | Passed |
| Keyboard and touch controls | Passed |
| Victory, defeat and win registration | Passed |
| NFT claim, redemption and retained ownership | Passed |
| Community statistics | Passed |

Browser tests used local test accounts and simulated mobile controls. A game was won with 26 points.

## Issue #12 – December 26, 2026

### Automated tests

| Test | Result |
| --- | --- |
| Foundry | 38/38 passed |
| Frontend unit tests | 18/18 passed |
| Route tests | 7/7 passed |
| Anvil integration | 1/1 passed |
| TypeScript | Passed |
| ESLint | Passed |
| Production build | Passed |

The delayed frame regression test failed before the timer fix and passed afterwards. The game also finished after 60 seconds at a simulated 10 FPS.

### Browser tests

| Test on local Anvil | Result |
| --- | --- |
| Wallet connection and network switching | Passed |
| Faucet, approval, burn and cooldown | Passed |
| Rejected transactions and double-click protection | Passed |
| Wallet changes and network interruptions | Passed |
| Keyboard and mobile controls | Passed |
| Interrupted games and previous wins | Passed |
| Victory, defeat and win registration | Passed |
| NFT claim, verification and redemption | Passed |
| Community statistics | Passed |
| Navigation, FAQ and both themes | Passed |

Mobile controls were tested in a simulated mobile environment.

Background positioning was checked across all six pages in both themes, with the wallet disconnected, connected and on the wrong network.

Nine wins were simulated on Anvil to test the NFT reward flow.
The tenth game was won with 23 points.
The player claimed pass #1 and kept it after the bakery redeemed it.

Community showed 10 attempts, 10 wins, 1 claimed pass and 49 remaining passes.

## Issue #13 – December 28, 2026

### Automated tests

| Test | Result |
| --- | --- |
| Clean installation with npm ci | Passed |
| npm audit | 0 vulnerabilities reported |
| Foundry | 38/38 passed |
| Frontend unit tests | 18/18 passed |
| Route tests | 7/7 passed |
| Anvil integration | 1/1 passed |
| TypeScript | Passed |
| ESLint | Passed |
| Production build | Passed |

Next.js and eslint-config-next were updated from 16.5.1 to 16.5.3.

### Base Sepolia

All three contracts were deployed and verified on BaseScan.

| Read-only check | Result |
| --- | --- |
| Deployed contract code | Passed |
| Contract addresses and connections | Passed |
| Token ownership and bakery authorization | Passed |
| Initial faucet reserve of 10,000 BAKE | Passed |
| Token supply cap and cooldowns | Passed |
| Game cost and duration | Passed |
| NFT eligibility and supply limit | Passed |
| Unauthorized minting and redemption simulations | Passed |

### Manual tests

| Local frontend with MetaMask on Base Sepolia | Result |
| --- | --- |
| Wallet connection and disconnection | Passed |
| Network switching | Passed |
| Player and bakery accounts tested separately | Passed |
| Token information and BaseScan links | Passed |
| Faucet status and balance | Passed |
| Community statistics | Passed |
| Rewards and bakery redemption visibility | Passed |

The complete NFT claim and redemption flow was previously tested on local Anvil during Issue #12.

### Known limitations

- Game results are submitted by the browser and can be manipulated.
- One person can use multiple wallets.
