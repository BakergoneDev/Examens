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

Remaining wallet edge cases, including account switching, will be tested in Issue #12.

Mobile testing was done using browser simulation.

### Foundry

| Test | Result |
| --- | --- |
| Foundry configuration | Passed |
| Base Sepolia connection | Passed |
| Local Anvil startup | Passed |
| Local RPC connection | Passed |

No smart contracts have been implemented yet.

### Screenshots

- [Desktop](screenshots/issue-1/issue-1-home-desktop.jpg)
- [Mobile](screenshots/issue-1/issue-1-home-mobile.jpg)
