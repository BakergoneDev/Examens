# Project Logbook – BakePass

*Click on an issue to expand it.*

## Sprint 1

<details>
<summary><strong>Issue #1 – Project setup</strong></summary>

### November 2026 – The beginning

I started planning BakePass back in November and submitted my project idea to Sara. Unfortunately, there was some miscommunication, and I ended up waiting much longer than expected for feedback.

![Waiting for Sara's reply](screenshots/issue-1/sara-waiting-english.gif)

After contacting her again in December, I found out that she had missed my comments. I finally got the approval on December 9 and could start moving forward with the project.

Since the deadline is December 30, I don't have a lot of time. My plan is to keep everything as simple as possible and focus on one issue at a time.

### December 9-10, 2026 – Setting up the project

The project was set up with Next.js, TypeScript, Tailwind and Foundry. The frontend and smart contracts are kept separate to make the project easier to work with.

For now, the website only has a simple navigation, six pages and a wallet connection.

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

</details>

<details>
<summary><strong>Issue #2 – BAKE token and faucet</strong></summary>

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

</details>

<details>
<summary><strong>Issue #3 – Daily game attempts</strong></summary>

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

</details>

<details>
<summary><strong>Issue #4 – Bread Catcher</strong></summary>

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

</details>

<details>
<summary><strong>Issue #5 – TNT, difficulty and game results</strong></summary>

### December 15-16 2026 – Bread Catcher gets TNT

This is pretty much my life right now. One minute I'm baking bread, the next I'm coding a game about catching it. Between the Christmas rush and my exam project, I don't know which way I'm being pulled. At least the dough gets to rest.

![Baking bread with one hand and coding with the other](screenshots/issue-05/bagare-och-kodare.gif)

![Issue #5 in progress](screenshots/issue-05/board-in-progress.png)

I added a 60-second timer, TNT and a speed increase every 15 seconds. Now I had to catch 15 loaves and survive the whole round.

![Bread Catcher before connecting my wallet](screenshots/issue-05/bread-catcher-start.png)

My test wallet showed 0 ETH, so I needed some local ETH for gas.

![MetaMask showing a fee warning](screenshots/issue-05/faucet-fee-warning.png)

![My test wallet showing 0 ETH on Anvil](screenshots/issue-05/anvil-wallet-balance.png)

Then I ran into a nonce mismatch. MetaMask suggested 3, but the fresh Anvil node expected 0.

![MetaMask suggesting nonce 3](screenshots/issue-05/faucet-nonce.png)

![Failed faucet claim](screenshots/issue-05/faucet-failed.png)

It was a small fix in the end. I checked the next nonce on Anvil and used it in MetaMask. The claim went through and I got my 5 BAKE.

I caught 18 loaves with 27 seconds left and still managed to hit TNT.

![Game over with 18 points and 27 seconds left](screenshots/issue-05/bread-catcher-game-over.png)

Getting to 15 felt too easy, so I made the drops faster and added more TNT. I tried again, got to 15 and hit TNT again. That felt about right.

I checked the second attempt on Anvil. Starting the game burned 5 BAKE and set the next attempt exactly 24 hours later.

![Anvil showing the 5 BAKE burn and 24-hour cooldown](screenshots/issue-05/anvil-start-attempt.png)

![Issue #5 in review](screenshots/issue-05/board-in-review.png)

![Issue #5 done](screenshots/issue-05/board-done.png)

And that's Sprint 1 done. Thank you and goodnight from me and my emotional support baguette.

![Taking a bow with my baguette](screenshots/issue-05/sprint-baguetten.gif)

</details>

## Sprint 2

<details>
<summary><strong>Issue #6 – Wins and community counters</strong></summary>

### December 16, 2026 – Wins and community counters

Sprint 2 has officially started. A moment of silence for my free time.

![RIP my free time](screenshots/issue-06/rip-free-time.gif)

![Issue #6 in progress](screenshots/issue-06/board-in-progress.png)

Remember when I said the game was too easy? Yeah, about that.

After getting blown up a couple of times, I lowered the TNT chance to 5% for testing. I actually wanted to test the win counter at some point.

![Game over after hitting TNT](screenshots/issue-06/game-over-tnt-1.png)

![Another TNT hit with 49 seconds left](screenshots/issue-06/game-over-tnt-2.png)

I finished with 32 points and finally got to click Record win.

![Bread Catcher with 32 points](screenshots/issue-06/game-won.png)

![Recording the win in MetaMask](screenshots/issue-06/record-win-request.png)

The transaction went through, and my win counter went from 0 to 1. I refreshed the page just to make sure it was still there.

![First recorded win](screenshots/issue-06/win-recorded.png)

![Issue #6 in review](screenshots/issue-06/board-in-review.png)

![Issue #6 done](screenshots/issue-06/board-done.png)

Next time I say the game is too easy, somebody please take my keyboard away.

![My reaction to 5% TNT](screenshots/issue-06/tnt-five-percent.gif)

</details>

<details>
<summary><strong>Issue #7 – Golden Bread Pass</strong></summary>

### December 17, 2026 – Golden Bread Pass

![Five percent chance of rain](screenshots/issue-07/five-percent-chance-of-rain.gif)

![Issue #7 in progress](screenshots/issue-07/board-in-progress.png)

After all that trouble with TNT, I finally have something to show for those wins.

I added the Golden Bread Pass contract. The `claimPass()` function checks if I have at least 10 wins, if I already own a pass and if there are any left.

![Highlighted claimPass() function](screenshots/issue-07/claim-pass.png)

I tested what happens at 9 and 10 wins, tried claiming twice, transferring the pass and getting hold of pass number 51. All four tests passed.

![Four passing Golden Bread Pass tests in Foundry](screenshots/issue-07/foundry-pass-tests.png)

Luckily, I didn't have to win 510 rounds of Bread Catcher to check that last one.

Unfortunately, I forgot to include my dog in the threat model.

![Smart contract, smarter dog](screenshots/issue-07/smart-contract-smarter-dog.gif)

![Issue #7 in review](screenshots/issue-07/board-in-review.png)

![Issue #7 done](screenshots/issue-07/board-done.png)

</details>

<details>
<summary><strong>Issue #8 – Bakery redemption</strong></summary>

### December 18, 2026 – Bakery redemption

![Issue #8 in progress](screenshots/issue-08/board-in-progress.png)

Now that players can claim their Golden Bread Pass, the bakery needs a way to redeem it.

I added `redeem()` to the existing NFT contract. Only the bakery wallet can use it, and each pass can only be redeemed once.

![Bakery address, redemption status and errors](screenshots/issue-08/redemption-state.png)

![Bakery wallet and redeem() in GoldenBreadPass.sol](screenshots/issue-08/redeem.png)

I also tested what happens if someone else tries to redeem it or if the same pass is used twice. The NFT stays in the player's wallet even after redemption.

![Four passing redemption tests in Foundry](screenshots/issue-08/foundry-redemption-tests.png)

![Different dog, same pass](screenshots/issue-08/different-dog-same-pass.gif)

![Issue #8 in review](screenshots/issue-08/board-in-review.png)

![Issue #8 done](screenshots/issue-08/board-done.png)

</details>

<details>
<summary><strong>Issue #9 – Connecting token and reward functionality</strong></summary>

### December 20, 2026 – Connecting token and reward functionality

![Issue #9 in progress](screenshots/issue-09/board-in-progress.png)

I connected the Golden Bread Pass to the Rewards page. Players can now see their progress, claim their pass and check if it has been redeemed.

![Rewards without a connected wallet](screenshots/issue-09/rewards-disconnected.png)

![10/10 wins](screenshots/issue-09/rewards-eligible.png)

I tested everything with two MetaMask accounts. Test 3 was the player and Test 4 was the bakery.

![Testing the Rewards flow with two wallets](screenshots/issue-09/end-to-end-testing.gif)

I claimed pass #1 with the player account, leaving 49 passes available.

![Claimed pass](screenshots/issue-09/pass-claimed.png)

One problem I ran into was that the bakery couldn't verify a newly claimed pass if the page was already open. It was still using the old pass count. I fixed it by checking the pass ID directly against the contract.

![Bakery redemption](screenshots/issue-09/bakery-redemption.png)

![Pass verified before redemption](screenshots/issue-09/bakery-pass-unused.png)

I switched to Test 4, entered the pass ID and redeemed it.

![Redeemed pass](screenshots/issue-09/bakery-pass-redeemed.png)

Back on Test 3, the pass was still in my wallet, now marked as redeemed.

![Player's redeemed pass](screenshots/issue-09/player-pass-redeemed.png)

All that for a loaf of bread that doesn't even exist.

That’s a wrap on Sprint 2. My dog gets a spot in the credits and stays in the threat model. Good boy.

![Sprint 2 complete – Good boy](screenshots/issue-09/sprint-2-final-good-boy.gif)

</details>

## Sprint 3

<details>
<summary><strong>Issue #10 – Website pages and content</strong></summary>

### December 22, 2026 – Website pages and content

![Issue #10 in progress](screenshots/issue-10/board-in-progress.png)

I finally got around to filling in the empty pages. Home, Token, Community and Roadmap are now done.

Writing the story for the Home page made me realise that after 13 years as a baker, I'm still working with bread.

![Home](screenshots/issue-10/home.png)

I added the token information, contract addresses and a few common questions.

![Token](screenshots/issue-10/token.png)

![FAQ](screenshots/issue-10/faq.png)

I connected the Community page to the Game and Golden Bread Pass contracts. The numbers matched what I had on Anvil, even without connecting a wallet.

![Community](screenshots/issue-10/community.png)

I also added a roadmap with what I've finished so far and a few ideas for the future.

![Roadmap](screenshots/issue-10/roadmap.png)

![Issue #10 in review](screenshots/issue-10/board-in-review.png)

![Issue #10 done](screenshots/issue-10/board-done.png)
---

## My dog has spoken 
![Frequently asked questions](screenshots/issue-10/frequently-asked-questions.gif)

357 requests from the same user. I knew I’d forgotten a cooldown somewhere.

</details>

<details>
<summary><strong>Issue #11 – Design and responsiveness</strong></summary>

### December 24, 2026 – Design and responsiveness

![Issue #11 in progress](screenshots/issue-11/board-in-progress.png)

I've spent quite a few days looking at a white website with black text. It was finally time to make it look like a bakery.

I went with a 90s pixel art style and used VT323 across all six pages.

![Home in light mode](screenshots/issue-11/home-light.png)

I tried a few different colours for dark mode. I originally went with brown because of the bakery theme, but I ended up liking purple more.

![Home in dark mode](screenshots/issue-11/home-dark.png)

Bread Catcher got its own arcade-style panels. I kept the original game mechanics and added little loaves of bread to show the player's progress.

![Bakery](screenshots/issue-11/bakery.png)

The Token page became a recipe book, Community got a scoreboard and Roadmap became a bakery noticeboard.

![Token](screenshots/issue-11/token.png)

![Community](screenshots/issue-11/community.png)

![Rewards](screenshots/issue-11/rewards.png)

![Roadmap](screenshots/issue-11/roadmap.png)

One small problem was the wallet menu covering the network button and error messages. I adjusted the layout so both remain visible.

![Bakery on mobile](screenshots/issue-11/bakery-mobile.png)

![Issue #11 in review](screenshots/issue-11/board-in-review.png)

![Issue #11 done](screenshots/issue-11/board-done.png)

I thought “one pixel left” was about the play button.

Turns out that’s how much of the bed my dog left me.

![Responsive nightmares](screenshots/issue-11/responsive-nightmares.gif)

</details>

<details>
<summary><strong>Issue #12 – Test the complete application</strong></summary>

### December 26, 2026 – Testing BakePass

![Issue #12 in progress](screenshots/issue-12/board-in-progress.png)

I found a way to make Bread Catcher easier without actually getting better at it.

If the browser slowed down, the timer kept going while the bread and TNT barely moved. I fixed that and added a test to make sure it doesn't happen again.

I also fixed two small issues with the faucet when switching wallets or losing the network connection.

I simplified the home page, moved the story to Community and shortened the roadmap. I also replaced the wallet dropdown with a single button.

Everything looked fine until I connected my wallet to the wrong network. Suddenly, the whole bakery was jumping up and down when I changed pages. It turned out the background positioning depended on the page height, so I changed how it was positioned.

The final test run ended with 23 points, a tenth win and a Golden Bread Pass that was successfully redeemed.

![Issue #12 in review](screenshots/issue-12/board-in-review.png)

![Issue #12 done](screenshots/issue-12/board-done.png)

![My Hero](screenshots/issue-12/my-hero.gif)

</details>

<details>
<summary><strong>Issue #13 – Deploy and prepare final delivery</strong></summary>

### December 28, 2026 – Moving to Base Sepolia

![Issue #13 in progress](screenshots/issue-13/board-in-progress.png)

I created three separate test accounts for BakePass. One for deploying the contracts, one for the bakery and one for the player.

After more than two weeks of testing on Anvil, it was finally time to deploy everything to Base Sepolia.

I deployed BakeToken first, followed by Game and GoldenBreadPass. All three contracts were verified on BaseScan.

I then connected the local frontend to the deployed contracts and tested both MetaMask accounts separately.

The BakeToken contract held 10,000 BAKE in the faucet reserve. I had 50 passes ready to go and absolutely no customers.

![Issue #13 in review](screenshots/issue-13/board-in-review.png)

![Issue #13 done](screenshots/issue-13/board-done.png)

After 13 years of working as a baker, I never thought I would end up writing smart contracts and building a game about catching bread.

I'm proud of how far I've come and how much I've learned throughout this project. It feels good to bring a little piece of my old profession into my new one.

From baking bread to burning tokens.


Thanks for following along! 🍞

![Sprint 3 – BakePass project complete](screenshots/issue-13/sprint-3-bakepass-project-complete.gif)

</details>

