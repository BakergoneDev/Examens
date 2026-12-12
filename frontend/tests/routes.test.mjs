import assert from "node:assert/strict";
import test from "node:test";

const baseUrl = process.env.TEST_BASE_URL ?? "http://127.0.0.1:3000";
const paths = ["/", "/bakery", "/token", "/community", "/rewards", "/roadmap"];

for (const path of paths) {
  test(`${path} loads`, async () => {
    const response = await fetch(new URL(path, baseUrl), { redirect: "manual" });
    assert.equal(response.status, 200);

    if (path === "/") {
      const html = await response.text();
      assert.ok(html.includes('aria-label="Wallet"'));
      for (const link of paths) {
        assert.ok(html.includes(`href="${link}"`), `Missing link: ${link}`);
      }
    }

    if (path === "/bakery") {
      const html = await response.text();
      assert.ok(html.includes('aria-label="BAKE faucet"'));
    }
  });
}

test("unknown page returns 404", async () => {
  const response = await fetch(new URL("/unknown-bakepass-page", baseUrl));
  assert.equal(response.status, 404);
});
