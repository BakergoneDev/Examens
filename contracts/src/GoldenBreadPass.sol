// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {Game} from "./Game.sol";

contract GoldenBreadPass is ERC721 {
    uint256 public constant REQUIRED_WINS = 10;
    uint256 public constant MAX_SUPPLY = 50;

    Game public immutable game;
    address public immutable bakery;
    uint256 public totalClaimed;

    mapping(address => uint256) public passOf;
    mapping(uint256 => bool) public redeemed;

    error NotEnoughWins();
    error AlreadyClaimed();
    error SoldOut();
    error NonTransferable();
    error InvalidBakery();
    error UnauthorizedBakery();
    error AlreadyRedeemed();

    constructor(Game gameContract, address bakeryWallet) ERC721("Golden Bread Pass", "GBPASS") {
        if (bakeryWallet == address(0)) revert InvalidBakery();

        game = gameContract;
        bakery = bakeryWallet;
    }

    function claimPass() external {
        if (game.wins(msg.sender) < REQUIRED_WINS) revert NotEnoughWins();
        if (balanceOf(msg.sender) > 0) revert AlreadyClaimed();
        if (totalClaimed >= MAX_SUPPLY) revert SoldOut();

        totalClaimed++;
        passOf[msg.sender] = totalClaimed;
        _safeMint(msg.sender, totalClaimed);
    }

    function redeem(uint256 tokenId) external {
        if (msg.sender != bakery) revert UnauthorizedBakery();
        _requireOwned(tokenId);
        if (redeemed[tokenId]) revert AlreadyRedeemed();

        redeemed[tokenId] = true;
    }

    function _update(address to, uint256 tokenId, address auth) internal override returns (address) {
        if (_ownerOf(tokenId) != address(0)) revert NonTransferable();

        return super._update(to, tokenId, auth);
    }
}
