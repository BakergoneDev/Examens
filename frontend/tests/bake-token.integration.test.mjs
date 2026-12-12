import assert from "node:assert/strict";
import test from "node:test";
import {
  createTestClient, getContract, http, isAddressEqual,
  parseAbi, parseEther, publicActions, walletActions,
} from "viem";
import { anvil } from "viem/chains";
import { bakeTokenAbi, getBakeTokenAddress } from "../src/lib/bake-token.ts";

test("claim 5 BAKE on local Anvil", async () => {
  const rpc = new URL(process.env.ANVIL_RPC_URL ?? "http://127.0.0.1:8545");
  assert.equal(rpc.protocol, "http:");
  assert.ok(["127.0.0.1", "localhost"].includes(rpc.hostname), "Use a local Anvil RPC.");

  const address = getBakeTokenAddress(process.env.TEST_BAKE_TOKEN_ADDRESS ?? "");
  assert.ok(address, "Set TEST_BAKE_TOKEN_ADDRESS to the local BakeToken address.");

  const client = createTestClient({ chain: anvil, mode: "anvil", transport: http(rpc.href) })
    .extend(publicActions)
    .extend(walletActions);
  assert.equal(await client.getChainId(), 31337);

  const abi = [...bakeTokenAbi, ...parseAbi(["function owner() view returns (address)"])];
  const token = getContract({ address, abi, client });
  const owner = await token.read.owner();
  const accounts = await client.getAddresses();
  assert.ok(accounts.some(account => isAddressEqual(account, owner)), "Expected a local owner.");
  const player = accounts.find(account => !isAddressEqual(account, owner));
  assert.ok(player, "Expected a separate test player.");

  const snapshot = await client.snapshot();
  try {
    const before = await token.read.balanceOf([player]);
    const reserve = await token.read.balanceOf([address]);
    const hash = await token.write.claimFaucet({ account: player });
    const receipt = await client.waitForTransactionReceipt({ hash });

    assert.equal(receipt.status, "success");
    assert.equal(await token.read.balanceOf([player]), before + parseEther("5"));
    assert.equal(await token.read.balanceOf([address]), reserve - parseEther("5"));

    const block = await client.getBlock({ blockNumber: receipt.blockNumber });
    const nextClaim = await token.read.nextFaucetClaim([player]);
    assert.equal(nextClaim, block.timestamp + 86400n);
    await assert.rejects(token.simulate.claimFaucet({ account: player }), /FaucetCooldown/);
  } finally {
    const restored = await client.request({ method: "evm_revert", params: [snapshot] });
    assert.equal(restored, true, "Could not restore the Anvil snapshot.");
  }
});
