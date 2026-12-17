// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

import {BakeToken} from "./BakeToken.sol";

contract Game {
    uint256 public constant ATTEMPT_COST = 5 ether;
    uint256 public constant ATTEMPT_COOLDOWN = 24 hours;
    uint256 public constant GAME_DURATION = 60 seconds;

    BakeToken public immutable token;
    mapping(address => uint256) public nextAttempt;
    mapping(address => uint256) public wins;
    mapping(address => uint256) private winAvailableAt;

    uint256 public totalAttempts;
    uint256 public totalWins;

    error AttemptCooldown(uint256 availableAt);
    error NoEligibleAttempt();

    constructor(BakeToken bakeToken) {
        token = bakeToken;
    }

    function startAttempt() external {
        uint256 availableAt = nextAttempt[msg.sender];
        if (block.timestamp < availableAt) revert AttemptCooldown(availableAt);

        nextAttempt[msg.sender] = block.timestamp + ATTEMPT_COOLDOWN;
        winAvailableAt[msg.sender] = block.timestamp + GAME_DURATION;
        totalAttempts++;

        token.burnFrom(msg.sender, ATTEMPT_COST);
    }

    function recordWin() external {
        uint256 availableAt = winAvailableAt[msg.sender];
        if (availableAt == 0 || block.timestamp < availableAt) {
            revert NoEligibleAttempt();
        }

        delete winAvailableAt[msg.sender];
        wins[msg.sender]++;
        totalWins++;
    }
}
