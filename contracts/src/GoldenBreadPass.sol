// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {Game} from "./Game.sol";

contract GoldenBreadPass is ERC721 {
    uint256 public constant REQUIRED_WINS = 10;
    uint256 public constant MAX_SUPPLY = 50;

    Game public immutable game;
    uint256 public totalClaimed;

    error NotEnoughWins();
    error AlreadyClaimed();
    error SoldOut();
    error NonTransferable();

    constructor(Game gameContract) ERC721("Golden Bread Pass", "GBPASS") {
        game = gameContract;
    }

    function claimPass() external {
        if (game.wins(msg.sender) < REQUIRED_WINS) revert NotEnoughWins();
        if (balanceOf(msg.sender) > 0) revert AlreadyClaimed();
        if (totalClaimed >= MAX_SUPPLY) revert SoldOut();

        totalClaimed++;
        _safeMint(msg.sender, totalClaimed);
    }

    function _update(address to, uint256 tokenId, address auth) internal override returns (address) {
        if (_ownerOf(tokenId) != address(0)) revert NonTransferable();

        return super._update(to, tokenId, auth);
    }
}
