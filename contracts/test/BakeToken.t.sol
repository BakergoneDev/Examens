// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

import {Test} from "forge-std/Test.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ERC20Capped} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Capped.sol";
import {IERC20Errors} from "@openzeppelin/contracts/interfaces/draft-IERC6093.sol";
import {BakeToken} from "../src/BakeToken.sol";

contract BakeTokenTest is Test {
    BakeToken token;
    address owner = makeAddr("owner");
    address spender = makeAddr("spender");
    address player = address(this);

    function setUp() public {
        token = new BakeToken(owner);
    }

    function testInitialReserve() public view {
        assertEq(token.name(), "BakePass Token");
        assertEq(token.symbol(), "BAKE");
        assertEq(token.decimals(), 18);
        assertEq(token.owner(), owner);
        assertEq(token.cap(), 1_000_000 ether);
        assertEq(token.totalSupply(), 10_000 ether);
        assertEq(token.balanceOf(address(token)), 10_000 ether);
        assertEq(token.balanceOf(owner), 0);
    }

    function testRejectsZeroOwner() public {
        vm.expectPartialRevert(Ownable.OwnableInvalidOwner.selector);
        new BakeToken(address(0));
    }

    function testOwnerCanMint() public {
        vm.prank(owner);
        token.mint(player, 20 ether);
        assertEq(token.balanceOf(player), 20 ether);
        assertEq(token.totalSupply(), 10_020 ether);
    }

    function testPlayerCannotMint() public {
        vm.expectPartialRevert(Ownable.OwnableUnauthorizedAccount.selector);
        token.mint(player, 1 ether);
    }

    function testMintLimit() public {
        vm.startPrank(owner);
        token.mint(player, 990_000 ether);
        vm.expectPartialRevert(ERC20Capped.ERC20ExceededCap.selector);
        token.mint(player, 1);
        vm.stopPrank();
        assertEq(token.totalSupply(), 1_000_000 ether);
    }

    function testBurn() public {
        token.claimFaucet();
        token.burn(5 ether);
        assertEq(token.balanceOf(player), 0);
        assertEq(token.totalSupply(), 9_995 ether);
    }

    function testBurnNeedsBalance() public {
        vm.expectPartialRevert(IERC20Errors.ERC20InsufficientBalance.selector);
        token.burn(5 ether);
    }

    function testMintAfterBurn() public {
        vm.prank(owner);
        token.mint(player, 990_000 ether);
        token.burn(5 ether);
        vm.prank(owner);
        token.mint(address(token), 5 ether);
        assertEq(token.totalSupply(), 1_000_000 ether);
        assertEq(token.balanceOf(address(token)), 10_005 ether);
    }

    function testBurnUsesAllowance() public {
        token.claimFaucet();
        token.approve(spender, 5 ether);
        vm.prank(spender);
        token.burnFrom(player, 5 ether);
        assertEq(token.allowance(player, spender), 0);
        assertEq(token.balanceOf(player), 0);
        assertEq(token.totalSupply(), 9_995 ether);
    }

    function testBurnNeedsFullAllowance() public {
        token.claimFaucet();
        token.approve(spender, 4 ether);
        vm.prank(spender);
        vm.expectPartialRevert(IERC20Errors.ERC20InsufficientAllowance.selector);
        token.burnFrom(player, 5 ether);
        assertEq(token.allowance(player, spender), 4 ether);
        assertEq(token.balanceOf(player), 5 ether);
    }

    function testOwnerAlsoNeedsAllowance() public {
        token.claimFaucet();
        vm.prank(owner);
        vm.expectPartialRevert(IERC20Errors.ERC20InsufficientAllowance.selector);
        token.burnFrom(player, 5 ether);
    }
}
