// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

import {Test} from "forge-std/Test.sol";
import {IERC721Errors} from "@openzeppelin/contracts/interfaces/draft-IERC6093.sol";
import {BakeToken} from "../src/BakeToken.sol";
import {Game} from "../src/Game.sol";
import {GoldenBreadPass} from "../src/GoldenBreadPass.sol";

contract GoldenBreadPassTest is Test {
    BakeToken token;
    Game game;
    GoldenBreadPass pass;
    address player = makeAddr("player");
    address bakery = makeAddr("bakery");

    function setUp() public {
        token = new BakeToken(address(this));
        game = new Game(token);
        pass = new GoldenBreadPass(game, bakery);
    }

    function earnWins(address wallet, uint256 count) internal {
        vm.startPrank(wallet);

        for (uint256 i = 0; i < count; i++) {
            token.claimFaucet();
            token.approve(address(game), 5 ether);
            game.startAttempt();
            vm.warp(block.timestamp + 60 seconds);
            game.recordWin();
            vm.warp(game.nextAttempt(wallet));
        }

        vm.stopPrank();
    }

    function claimPlayerPass() internal {
        earnWins(player, 10);
        vm.prank(player);
        pass.claimPass();
    }

    function testClaimEligibility() public {
        earnWins(player, 9);

        vm.prank(player);
        vm.expectRevert(GoldenBreadPass.NotEnoughWins.selector);
        pass.claimPass();
        assertEq(pass.passOf(player), 0);

        earnWins(player, 1);

        vm.prank(player);
        pass.claimPass();
        assertEq(pass.ownerOf(1), player);
        assertEq(pass.passOf(player), 1);
    }

    function testOnePassPerWallet() public {
        earnWins(player, 10);

        vm.startPrank(player);
        pass.claimPass();

        vm.expectRevert(GoldenBreadPass.AlreadyClaimed.selector);
        pass.claimPass();
        vm.stopPrank();
    }

    function testSupplyLimit() public {
        for (uint256 i = 1; i <= 50; i++) {
            address wallet = makeAddr(vm.toString(i));
            earnWins(wallet, 10);

            vm.prank(wallet);
            pass.claimPass();
            assertEq(pass.passOf(wallet), i);
        }

        assertEq(pass.totalClaimed(), 50);

        earnWins(player, 10);
        vm.prank(player);
        vm.expectRevert(GoldenBreadPass.SoldOut.selector);
        pass.claimPass();
    }

    function testTransfersBlocked() public {
        earnWins(player, 10);
        address other = makeAddr("other");

        vm.startPrank(player);
        pass.claimPass();

        vm.expectRevert(GoldenBreadPass.NonTransferable.selector);
        pass.transferFrom(player, other, 1);

        vm.expectRevert(GoldenBreadPass.NonTransferable.selector);
        pass.safeTransferFrom(player, other, 1);
        vm.stopPrank();
    }

    function testRedeem() public {
        claimPlayerPass();

        vm.prank(bakery);
        pass.redeem(1);

        assertTrue(pass.redeemed(1));
        assertEq(pass.ownerOf(1), player);
        assertEq(pass.passOf(player), 1);
        assertEq(pass.totalClaimed(), 1);

        vm.prank(player);
        vm.expectRevert(GoldenBreadPass.AlreadyClaimed.selector);
        pass.claimPass();
    }

    function testUnauthorizedRedemption() public {
        claimPlayerPass();

        vm.prank(player);
        vm.expectRevert(GoldenBreadPass.UnauthorizedBakery.selector);
        pass.redeem(1);
    }

    function testInvalidPass() public {
        vm.prank(bakery);
        vm.expectPartialRevert(IERC721Errors.ERC721NonexistentToken.selector);
        pass.redeem(1);
    }

    function testDuplicateRedemption() public {
        claimPlayerPass();

        vm.startPrank(bakery);
        pass.redeem(1);

        vm.expectRevert(GoldenBreadPass.AlreadyRedeemed.selector);
        pass.redeem(1);
        vm.stopPrank();
    }
}
