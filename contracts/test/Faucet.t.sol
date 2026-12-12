// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

import {Test} from "forge-std/Test.sol";
import {BakeToken} from "../src/BakeToken.sol";

contract FaucetTest is Test {
    BakeToken token;
    address owner = makeAddr("owner");
    address player = address(this);

    function setUp() public {
        token = new BakeToken(owner);
        vm.warp(1 days);
    }

    function testFirstClaim() public {
        token.claimFaucet();
        assertEq(token.balanceOf(player), 5 ether);
        assertEq(token.balanceOf(address(token)), 9_995 ether);
        assertEq(token.totalSupply(), 10_000 ether);
        assertEq(token.nextFaucetClaim(player), block.timestamp + 24 hours);
    }

    function testSeparateWalletCooldowns() public {
        address otherPlayer = makeAddr("otherPlayer");
        token.claimFaucet();
        vm.prank(otherPlayer);
        token.claimFaucet();
        assertEq(token.balanceOf(player), 5 ether);
        assertEq(token.balanceOf(otherPlayer), 5 ether);
    }

    function testEarlyClaimsAreRejected() public {
        token.claimFaucet();
        uint256 nextClaim = token.nextFaucetClaim(player);
        vm.expectPartialRevert(BakeToken.FaucetCooldown.selector);
        token.claimFaucet();

        vm.warp(nextClaim - 1);
        vm.expectPartialRevert(BakeToken.FaucetCooldown.selector);
        token.claimFaucet();
        assertEq(token.balanceOf(player), 5 ether);
        assertEq(token.nextFaucetClaim(player), nextClaim);
    }

    function testClaimAt24Hours() public {
        token.claimFaucet();
        vm.warp(token.nextFaucetClaim(player));
        token.claimFaucet();
        assertEq(token.balanceOf(player), 10 ether);
        assertEq(token.totalSupply(), 10_000 ether);
        assertEq(token.nextFaucetClaim(player), block.timestamp + 24 hours);
    }

    function testClaimAfter24Hours() public {
        token.claimFaucet();
        vm.warp(token.nextFaucetClaim(player) + 1);
        token.claimFaucet();
        assertEq(token.balanceOf(player), 10 ether);
    }

    function testClaimAfterRefill() public {
        deal(address(token), address(token), 0, true);
        vm.expectRevert(BakeToken.InsufficientFaucetReserve.selector);
        token.claimFaucet();
        assertEq(token.nextFaucetClaim(player), 0);
        assertEq(token.balanceOf(player), 0);

        vm.prank(owner);
        token.mint(address(token), 5 ether);
        token.claimFaucet();
        assertEq(token.balanceOf(player), 5 ether);
        assertEq(token.balanceOf(address(token)), 0);
    }

    function testNoPartialPayout() public {
        deal(address(token), address(token), 4 ether, true);
        uint256 supply = token.totalSupply();
        vm.expectRevert(BakeToken.InsufficientFaucetReserve.selector);
        token.claimFaucet();
        assertEq(token.nextFaucetClaim(player), 0);
        assertEq(token.balanceOf(player), 0);
        assertEq(token.balanceOf(address(token)), 4 ether);
        assertEq(token.totalSupply(), supply);
    }
}
