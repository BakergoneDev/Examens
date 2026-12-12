import assert from "node:assert/strict";
import test from "node:test";
import { toHex, zeroAddress } from "viem";
import { getBakeTokenAddress, getFaucetAction, getFaucetErrorMessage } from "../src/lib/bake-token.ts";
import { getNetwork } from "../src/lib/network.ts";

const token = toHex(1, { size: 20 });

test("token address", () => {
  assert.equal(getBakeTokenAddress(token), token);
  assert.equal(getBakeTokenAddress(""), undefined);
  assert.equal(getBakeTokenAddress("invalid"), undefined);
  assert.equal(getBakeTokenAddress(zeroAddress), undefined);
});

test("supported networks", () => {
  assert.equal(getNetwork("").id, 84532);
  assert.equal(getNetwork("31337").id, 31337);
  assert.throws(() => getNetwork("1"));
});

test("faucet errors", () => {
  assert.equal(getFaucetErrorMessage({ code: 4001 }), "Request rejected.");
  assert.match(getFaucetErrorMessage({ code: 4900 }) ?? "", /network/);
  assert.equal(getFaucetErrorMessage(new Error()), "Transaction failed.");
});

test("a failed claim unlocks the button", () => {
  assert.equal(getFaucetAction(true, "pending").canClaim, false);
  assert.equal(getFaucetAction(true, "success").canClaim, false);

  const failed = getFaucetAction(true, "success", "reverted");
  assert.equal(failed.error, "Transaction failed.");
  assert.equal(failed.canClaim, true);
});
