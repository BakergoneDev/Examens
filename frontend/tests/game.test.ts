import assert from "node:assert/strict";
import test from "node:test";
import { basketWidth, basketY, boardWidth, breadHeight, fallSpeed, initialGame, moveBasket, step } from "../src/lib/game.ts";

const justAboveBasket = basketY - breadHeight - 1;

test("basket stays on the board", () => {
  assert.equal(moveBasket(0, -10), 0);
  assert.equal(moveBasket(boardWidth - basketWidth, 10), boardWidth - basketWidth);
});

test("caught bread gives one point", () => {
  const breads = [{ x: initialGame.basketX, y: justAboveBasket }];
  const game = step({ ...initialGame, breads, nextDrop: 1 }, 0, 0.05);
  assert.equal(game.score, 1);
  assert.equal(game.breads.length, 0);
});

test("missed bread gives no points", () => {
  const breads = [{ x: 0, y: justAboveBasket }];
  const game = step({ ...initialGame, breads, nextDrop: 1 }, 0, 0.05);
  assert.equal(game.score, 0);
});

test("14 points loses after 60 seconds", () => {
  const game = step({ ...initialGame, score: 14, nextDrop: 61 }, 0, 60);
  assert.equal(game.elapsed, 60);
  assert.equal(game.result, "lost");
});

test("15 points wins only after 60 seconds at 10 FPS", () => {
  let game = { ...initialGame, score: 15, nextDrop: 61 };

  for (let frame = 0; frame < 599; frame++) {
    game = step(game, 0, 0.1);
  }

  assert.equal(game.result, "");

  game = step(game, 0, 0.1);
  assert.equal(game.elapsed, 60);
  assert.equal(game.result, "won");
});

test("hitting TNT immediately ends the game", () => {
  const tnt = [{ x: initialGame.basketX, y: justAboveBasket }];
  const game = step({ ...initialGame, tnt, score: 15 }, 0, 0.05);
  assert.equal(game.result, "lost");
});

test("a delayed frame cannot skip gameplay", () => {
  const tnt = [{ x: initialGame.basketX, y: basketY - breadHeight - 25 }];
  const game = step({ ...initialGame, elapsed: 59, score: 15, tnt, nextDrop: 2 }, 0, 1);

  assert.equal(game.result, "lost");
  assert.ok(game.elapsed < 60);
});

test("fall speed increases every 15 seconds", () => {
  for (const time of [15, 30, 45]) {
    assert.ok(fallSpeed(time) > fallSpeed(time - 1));
  }
});
