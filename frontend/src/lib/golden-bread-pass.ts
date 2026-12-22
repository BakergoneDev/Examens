import { isAddress, parseAbi, zeroAddress } from "viem";

const address = process.env.NEXT_PUBLIC_GOLDEN_BREAD_PASS_ADDRESS;

export const passAddress =
  address && isAddress(address) && address !== zeroAddress
    ? address
    : undefined;

export const passAbi = parseAbi([
  "function game() view returns (address)",
  "function bakery() view returns (address)",
  "function REQUIRED_WINS() view returns (uint256)",
  "function MAX_SUPPLY() view returns (uint256)",
  "function totalClaimed() view returns (uint256)",
  "function passOf(address) view returns (uint256)",
  "function ownerOf(uint256) view returns (address)",
  "function redeemed(uint256) view returns (bool)",
  "function claimPass()",
  "function redeem(uint256 tokenId)",
  "error ERC721NonexistentToken(uint256 tokenId)",
]);
