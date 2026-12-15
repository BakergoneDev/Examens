# Project Logbook – BakePass

### November 2026 – The beginning

I started planning BakePass back in November and submitted my project idea to Sara. Unfortunately, there was some miscommunication, and I ended up waiting much longer than expected for feedback.

![Waiting for Sara's reply](screenshots/issue-1/sara-waiting-english.gif)

After contacting her again in December, I found out that she had missed my comments. I finally got the approval on December 9 and could start moving forward with the project.

Since the deadline is December 30, I don't have a lot of time. My plan is to keep everything as simple as possible and focus on one issue at a time.

### December 9-10, 2026 – Setting up the project

Today the focus was on getting the project started.

The project was set up with Next.js, TypeScript, Tailwind and Foundry. The frontend and smart contracts are kept separate to make the project easier to work with.

For now, the website only has a simple navigation, six pages and a wallet connection. I want to build the design and functionality step by step rather than trying to do everything at once.

Foundry also worked directly in Windows, which was nice since I wanted to avoid using WSL.

The basic tests passed, and I tested the wallet connection with MetaMask in Firefox. I still need to check that the displayed address updates correctly when switching accounts.

Next up is the BAKE token.

![Desktop](screenshots/issue-1/issue-1-home-desktop.jpg)

![Mobile](screenshots/issue-1/issue-1-home-mobile.jpg)

### First issue done

I moved Issue #1 from In progress to In review and then to Done on my GitHub project board. One issue done, twelve to go.

![Issue #1 in progress](screenshots/issue-1/issue-1-board-in-progress.png)

![Issue #1 in review](screenshots/issue-1/issue-1-board-in-review.png)

![Issue #1 done](screenshots/issue-1/issue-1-board-done.png)

### December 11, 2026 – The BAKE faucet

Just me trying to finish my degree project. I promise this is my calm face.

![Typing at my desk with headphones on](screenshots/issue-02/headset-amstaff.gif)

I moved Issue #2 to In progress on my project board.

![Issue #2 in progress on the project board](screenshots/issue-02/board-in-progress.png)

I chose to start the faucet with 10,000 BAKE. Each claim takes 5 BAKE from that reserve, so the total supply stays the same.

The faucet is now on the Bakery page. The local Anvil tests passed, including a second claim getting rejected when the same wallet tried again straight away.

I tested the faucet in Firefox with MetaMask on local Anvil. I opened the Bakery page and connected my test wallet.

![Bakery before connecting the wallet](screenshots/issue-02/bakery-disconnected.png)

![MetaMask asking to connect to the local Bakery page](screenshots/issue-02/wallet-connection-request.png)

Bakery showed “Wrong network”, so I switched to Anvil.

![Bakery offering to switch to Anvil](screenshots/issue-02/bakery-wrong-network.png)

![Anvil in the MetaMask network list](screenshots/issue-02/wallet-network-selection.png)

My test wallet had 0 ETH on Anvil. Once it had 10 local test ETH for gas, I could try the faucet.

![Test wallet with 0 ETH on Anvil](screenshots/issue-02/anvil-wallet-before-funding.png)

![Test wallet with 10 local ETH and a Bakery balance of 0 BAKE](screenshots/issue-02/anvil-wallet-funded.png)

I rejected the first request in MetaMask. Bakery showed “Request rejected.” and my balance stayed at 0 BAKE.

![MetaMask asking me to confirm the faucet claim](screenshots/issue-02/faucet-transaction-request.png)

![Bakery showing the rejected request and a balance of 0 BAKE](screenshots/issue-02/faucet-rejected.png)

I tried again and received 5 BAKE.

![Bakery after claiming 5 BAKE](screenshots/issue-02/faucet-claimed.png)

After I reloaded the page, the balance and next claim time were still there, and the claim button stayed disabled.

![Balance and next claim time after reloading Bakery](screenshots/issue-02/faucet-after-reload.png)

I moved Issue #2 to In review and then to Done.

![Issue #2 in review](screenshots/issue-02/board-in-review.png)

![Issue #2 done](screenshots/issue-02/board-done.png)

### December 12, 2026 – Daily game attempts

Next up was the daily game attempt. I already had the burn function from the BAKE contract, so why not just reuse it?

![Issue #3 in progress on the project board](screenshots/issue-03/board-in-progress.png)

The idea is to let people play once a day for 5 BAKE, even if they have more tokens in their wallet.

![Game.sol in VS Code](screenshots/issue-03/game-contract.png)

With the deadline getting closer, I didn't want to spend too much time on this part. I tested it locally with Foundry and Anvil, and everything worked as expected.

![Game tests in Foundry](screenshots/issue-03/foundry-game-tests.png)

![Issue #3 in review](screenshots/issue-03/board-in-review.png)

![Issue #3 done](screenshots/issue-03/board-done.png)

Now comes the fun part, actually building the game.

### December 13-14, 2026 – Bread Catcher

![Coding with a Lucia crown and a saffron bun](screenshots/issue-04/lucia-och-lussebullen.gif)

Started working on the game today. I decided to go with a simple 90s arcade style.

![Issue #4 in progress on the project board](screenshots/issue-04/board-in-progress.png)

The basket can now move left and right, and bread falls at random positions and intervals. You get one point for each loaf you catch.

![Bread Catcher on desktop](screenshots/issue-04/bread-catcher-desktop.png)

![Bread Catcher in a simulated mobile browser](screenshots/issue-04/bread-catcher-mobile.png)

I tested the keyboard controls and scoring. The next step is to add TNT, a timer and increasing difficulty.

![Issue #4 in review](screenshots/issue-04/board-in-review.png)

![Issue #4 done](screenshots/issue-04/board-done.png)
