// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20Capped} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Capped.sol";
import {ERC20Burnable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract BakeToken is ERC20Capped, ERC20Burnable, Ownable {
    uint256 public constant INITIAL_SUPPLY = 10_000 ether;
    uint256 public constant FAUCET_AMOUNT = 5 ether;
    uint256 public constant FAUCET_COOLDOWN = 24 hours;

    mapping(address => uint256) public nextFaucetClaim;

    error FaucetCooldown(uint256 availableAt);
    error InsufficientFaucetReserve();

    constructor(address initialOwner)
        ERC20("BakePass Token", "BAKE")
        ERC20Capped(1_000_000 ether)
        Ownable(initialOwner)
    {
        // Startreserv
        _mint(address(this), INITIAL_SUPPLY);
    }

    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }

    function claimFaucet() external {
        uint256 availableAt = nextFaucetClaim[msg.sender];
        if (block.timestamp < availableAt) revert FaucetCooldown(availableAt);
        if (balanceOf(address(this)) < FAUCET_AMOUNT) revert InsufficientFaucetReserve();

        nextFaucetClaim[msg.sender] = block.timestamp + FAUCET_COOLDOWN;
        _transfer(address(this), msg.sender, FAUCET_AMOUNT);
    }

    function _update(address from, address to, uint256 value) internal override(ERC20, ERC20Capped) {
        super._update(from, to, value);
    }
}
