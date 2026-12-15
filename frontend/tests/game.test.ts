import assert from "node:assert/strict";
import test from "node:test";
import { basketWidth, basketY, boardWidth, breadHeight, initialGame, moveBasket, step } from "../src/lib/game.ts";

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
