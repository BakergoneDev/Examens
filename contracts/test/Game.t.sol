// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

import {Test} from "forge-std/Test.sol";
import {IERC20Errors} from "@openzeppelin/contracts/interfaces/draft-IERC6093.sol";
import {BakeToken} from "../src/BakeToken.sol";
import {Game} from "../src/Game.sol";

contract GameTest is Test {
    BakeToken token;
    Game game;
    address player = address(this);

    function setUp() public {
        token = new BakeToken(player);
        game = new Game(token);
        token.mint(player, 10 ether);
    }

    function approveAndStart() internal {
        token.approve(address(game), 5 ether);
        game.startAttempt();
    }

    function testStartAttempt() public {
        uint256 supply = token.totalSupply();
        approveAndStart();
        assertEq(token.balanceOf(player), 5 ether);
        assertEq(token.totalSupply(), supply - 5 ether);
        assertEq(token.allowance(player, address(game)), 0);
        assertEq(game.nextAttempt(player), block.timestamp + 24 hours);
    }

    function testInsufficientBalance() public {
        token.burn(6 ether);
        token.approve(address(game), 5 ether);
        vm.expectPartialRevert(IERC20Errors.ERC20InsufficientBalance.selector);
        game.startAttempt();
        assertEq(game.nextAttempt(player), 0);
        assertEq(token.allowance(player, address(game)), 5 ether);
    }

    function testMissingAllowance() public {
        vm.expectPartialRevert(IERC20Errors.ERC20InsufficientAllowance.selector);
        game.startAttempt();
        assertEq(game.nextAttempt(player), 0);
    }

    function testInsufficientAllowance() public {
        token.approve(address(game), 4 ether);
        vm.expectPartialRevert(IERC20Errors.ERC20InsufficientAllowance.selector);
        game.startAttempt();
        assertEq(token.balanceOf(player), 10 ether);
        assertEq(game.nextAttempt(player), 0);
    }

    function testBefore24Hours() public {
        approveAndStart();
        uint256 next = game.nextAttempt(player);
        token.approve(address(game), 5 ether);
        vm.warp(next - 1);
        vm.expectPartialRevert(Game.AttemptCooldown.selector);
        game.startAttempt();
        assertEq(token.balanceOf(player), 5 ether);
        assertEq(game.nextAttempt(player), next);
    }

    function testAt24Hours() public {
        approveAndStart();
        vm.warp(game.nextAttempt(player));
        approveAndStart();
        assertEq(game.nextAttempt(player), block.timestamp + 24 hours);
    }

    function testAfter24Hours() public {
        approveAndStart();
        vm.warp(game.nextAttempt(player) + 1);
        approveAndStart();
        assertEq(token.balanceOf(player), 0);
    }

    function testSeparateWallets() public {
        approveAndStart();
        address other = makeAddr("other");
        vm.startPrank(other);
        token.claimFaucet();
        approveAndStart();
        vm.stopPrank();
        assertEq(game.nextAttempt(other), block.timestamp + 24 hours);
    }
}
