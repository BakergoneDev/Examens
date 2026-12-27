export const boardWidth = 320;
export const boardHeight = 216;
export const basketWidth = 52;
export const basketHeight = 26;
export const basketY = boardHeight - basketHeight - 10;
export const breadWidth = 24;
export const breadHeight = 18;

export const duration = 60;
export const targetScore = 15;
const basketSpeed = 220;

type Drop = { x: number; y: number };
type Result = "" | "won" | "lost";

export const initialGame = {
  basketX: (boardWidth - basketWidth) / 2,
  breads: [] as Drop[],
  tnt: [] as Drop[],
  score: 0,
  nextDrop: 0,
  elapsed: 0,
  result: "" as Result,
};

export function moveBasket(x: number, distance: number) {
  return Math.max(0, Math.min(x + distance, boardWidth - basketWidth));
}

export function fallSpeed(elapsed: number) {
  return 130 + Math.floor(elapsed / 15) * 40;
}

export function step(game: typeof initialGame, direction: number, seconds: number): typeof initialGame {
  const end = Math.min(duration, game.elapsed + seconds);

  while (game.elapsed < end && !game.result) {
    game = advance(game, direction, Math.min(end, game.elapsed + 0.05));
  }

  return game;
}

function advance(game: typeof initialGame, direction: number, elapsed: number): typeof initialGame {
  const delta = elapsed - game.elapsed;
  const basketX = moveBasket(game.basketX, direction * basketSpeed * delta);
  const distance = fallSpeed(game.elapsed) * delta;
  const breads: Drop[] = [];
  const tnt: Drop[] = [];
  let score = game.score;
  let nextDrop = game.nextDrop - delta;

  function overlaps(x: number) {
    return x < basketX + basketWidth && x + breadWidth > basketX;
  }

  for (const { x, y } of game.breads) {
    const newY = y + distance;
    const crossesRim = y + breadHeight < basketY && newY + breadHeight >= basketY;
    if (crossesRim && overlaps(x)) score++;
    else if (newY < boardHeight) breads.push({ x, y: newY });
  }

  let hitTnt = false;
  for (const { x, y } of game.tnt) {
    const newY = y + distance * 1.4;
    if (newY + breadHeight >= basketY && newY < basketY + basketHeight && overlaps(x)) {
      hitTnt = true;
    }
    if (newY < boardHeight) tnt.push({ x, y: newY });
  }

  let result: Result = "";
  if (hitTnt) result = "lost";
  else if (elapsed >= duration) result = score >= targetScore ? "won" : "lost";
  else if (nextDrop <= 0) {
    const x = Math.random() * (boardWidth - breadWidth);
    const drops = Math.random() < 0.6 ? tnt : breads;
    drops.push({ x, y: -breadHeight });
    nextDrop = 0.5 + Math.random() * 0.9;
  }

  return { basketX, breads, tnt, score, nextDrop, elapsed, result };
}
