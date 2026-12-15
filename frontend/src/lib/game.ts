export const boardWidth = 320;
export const boardHeight = 216;
export const basketWidth = 52;
export const basketHeight = 26;
export const basketY = boardHeight - basketHeight - 10;
export const breadWidth = 24;
export const breadHeight = 18;

const basketSpeed = 220;
const breadSpeed = 90;

type Bread = { x: number; y: number };

export const initialGame = {
  basketX: (boardWidth - basketWidth) / 2,
  breads: [] as Bread[],
  score: 0,
  nextDrop: 0,
};

export function moveBasket(x: number, distance: number) {
  return Math.max(0, Math.min(x + distance, boardWidth - basketWidth));
}

export function step(game: typeof initialGame, direction: number, seconds: number) {
  const basketX = moveBasket(game.basketX, direction * basketSpeed * seconds);
  const breads: Bread[] = [];
  let score = game.score;
  let nextDrop = game.nextDrop - seconds;

  for (const { x, y } of game.breads) {
    const newY = y + breadSpeed * seconds;
    const crossesRim = y + breadHeight < basketY && newY + breadHeight >= basketY;
    const overlaps = x < basketX + basketWidth && x + breadWidth > basketX;

    if (crossesRim && overlaps) score++;
    else if (newY < boardHeight) breads.push({ x, y: newY });
  }

  if (nextDrop <= 0) {
    const x = Math.random() * (boardWidth - breadWidth);
    breads.push({ x, y: -breadHeight });
    nextDrop = 0.65 + Math.random() * 0.9;
  }

  return { basketX, breads, score, nextDrop };
}
