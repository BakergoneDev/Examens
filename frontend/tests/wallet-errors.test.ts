import assert from "node:assert/strict";
import test from "node:test";
import { BaseError, UserRejectedRequestError } from "viem";
import { getWalletErrorMessage } from "../src/lib/wallet-errors.ts";

test("a missing provider explains how to open or install a wallet", () => {
  const error = new Error("Provider not found");
  error.name = "ProviderNotFoundError";
  assert.match(getWalletErrorMessage(error), /No browser wallet was found/);
});

test("a rejected request remains understandable through Viem's error wrapper", () => {
  const error = new UserRejectedRequestError(Object.assign(new Error("User rejected the request"), { code: 4001 }));
  assert.match(getWalletErrorMessage(error), /rejected in your wallet/);
});

test("an already pending request directs the user to the existing wallet prompt", () => {
  assert.match(getWalletErrorMessage({ code: -32002 }), /already waiting/);
});

for (const code of [4900, 4901]) {
  test(`network disconnection ${code} gives recovery instructions`, () => {
    assert.match(getWalletErrorMessage({ code }), /disconnected from the network/);
  });
}

test("an unknown chain tells the user to add Base Sepolia", () => {
  assert.match(getWalletErrorMessage({ code: 4902 }), /Add Base Sepolia/);
});

test("nested provider errors retain their useful message", () => {
  const error = new BaseError("Connection failed", {
    cause: new BaseError("Provider failed", { cause: Object.assign(new Error("Rejected"), { code: 4001 }) }),
  });
  assert.match(getWalletErrorMessage(error), /rejected in your wallet/);
});

test("unexpected errors use a safe message without exposing provider details", () => {
  for (const error of [null, undefined, "private endpoint details", new Error("private endpoint details"), { code: -1 }]) {
    assert.equal(getWalletErrorMessage(error), "The wallet request failed. Check your wallet and try again.");
  }
});
