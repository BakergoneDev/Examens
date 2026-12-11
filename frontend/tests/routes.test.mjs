import assert from "node:assert/strict";
import test from "node:test";

const baseUrl = process.env.TEST_BASE_URL ?? "http://127.0.0.1:3000";
const pages = [
  ["/", "Home"],
  ["/bakery", "Bakery"],
  ["/token", "Token"],
  ["/community", "Community"],
  ["/rewards", "Rewards"],
  ["/roadmap", "Roadmap"],
];

for (const [path, title] of pages) {
  test(`${path} serves its page title, empty content area and shared layout`, async () => {
    const response = await fetch(new URL(path, baseUrl), { signal: AbortSignal.timeout(30000) });
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.ok(html.includes(`<title>${title} | BakePass</title>`));
    const main = html.match(/<main[^>]*id="main-content"[^>]*>([\s\S]*?)<\/main>/);
    assert.ok(main, "Missing main content area");
    assert.equal(main[1].replace(/<!--[\s\S]*?-->/g, "").trim(), "");
    assert.match(html, /<nav[^>]*aria-label="Main navigation"/);
    for (const [href] of pages) assert.ok(html.includes(`href="${href}"`), `Missing navigation link: ${href}`);
    assert.match(html, /aria-label="Wallet"/);
    assert.match(html, /Connect wallet/);
    assert.match(html, /<footer/);
    assert.match(html, /<footer[^>]*><p[^>]*>BakePass<\/p><\/footer>/);
  });
}

test("an unknown route returns 404", async () => {
  const response = await fetch(new URL("/unknown-bakepass-page", baseUrl));
  assert.equal(response.status, 404);
});
