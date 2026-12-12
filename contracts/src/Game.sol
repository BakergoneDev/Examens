// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

import {BakeToken} from "./BakeToken.sol";

contract Game {
    uint256 public constant ATTEMPT_COST = 5 ether;
    uint256 public constant ATTEMPT_COOLDOWN = 24 hours;

    BakeToken public immutable token;
    mapping(address => uint256) public nextAttempt;

    error AttemptCooldown(uint256 availableAt);

    constructor(BakeToken bakeToken) {
        token = bakeToken;
    }

    function startAttempt() external {
        uint256 availableAt = nextAttempt[msg.sender];
        if (block.timestamp < availableAt) revert AttemptCooldown(availableAt);

        nextAttempt[msg.sender] = block.timestamp + ATTEMPT_COOLDOWN;
        token.burnFrom(msg.sender, ATTEMPT_COST);
    }
}
