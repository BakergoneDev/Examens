import assert from "node:assert/strict";
import test from "node:test";
import { BaseError } from "viem";
import { getWalletErrorMessage } from "../src/lib/wallet-errors.ts";

test("missing wallet", () => {
  const message = getWalletErrorMessage({ name: "ProviderNotFoundError" });
  assert.ok(message.includes("No browser wallet was found"));
});

test("rejected wallet request", () => {
  const cause = Object.assign(new Error("Rejected"), { code: 4001 });
  const error = new BaseError("Request failed", { cause });
  assert.ok(getWalletErrorMessage(error).includes("rejected in your wallet"));
});

test("pending wallet request", () => {
  assert.ok(getWalletErrorMessage({ code: -32002 }).includes("already waiting"));
});

test("disconnected wallet", () => {
  for (const code of [4900, 4901]) {
    assert.ok(getWalletErrorMessage({ code }).includes("disconnected from the network"));
  }
});

test("unknown network", () => {
  assert.ok(getWalletErrorMessage({ code: 4902 }).includes("Add Base Sepolia"));
  assert.ok(getWalletErrorMessage({ code: 4902 }, "Anvil").includes("Add Anvil"));
});

test("unknown wallet error", () => {
  const fallback = "The wallet request failed. Check your wallet and try again.";
  assert.equal(getWalletErrorMessage(new Error("Private RPC details")), fallback);
  assert.equal(getWalletErrorMessage(null), fallback);
});
