"use client";

import { useEffect, useRef, useState } from "react";
import { useGame } from "@/hooks/useGame";
import { useRequiredWins } from "@/hooks/useGoldenBreadPass";
import {
  basketHeight, basketWidth, basketY, boardHeight, boardWidth,
  breadHeight, breadWidth, duration, initialGame, step, targetScore,
} from "@/lib/game";

export default function BreadCatcher() {
  const [round, setRound] = useState(initialGame);
  const attempt = useGame(round.result === "won");
  const { data: requiredWins } = useRequiredWins();
  const game = attempt.started ? round : initialGame;
  const playing = attempt.started && !game.result;
  const direction = useRef(0);

  useEffect(() => {
    if (!playing) return;
    let current = initialGame;
    let previous = performance.now();
    let frame: number;

    function update(now: number) {
      const seconds = Math.max(0, now - previous) / 1000;
      previous = now;
      current = step(current, direction.current, seconds);
      setRound(current);
      if (!current.result) frame = requestAnimationFrame(update);
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const move = event.key === "ArrowLeft" ? -1 : 1;
      if (event.type === "keydown") {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        direction.current = move;
      } else if (direction.current === move) {
        direction.current = 0;
      }
    }

    function stop() {
      direction.current = 0;
    }

    window.addEventListener("keydown", handleKey);
    window.addEventListener("keyup", handleKey);
    window.addEventListener("blur", stop);
    frame = requestAnimationFrame(update);

    return () => {
      stop();
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("keyup", handleKey);
      window.removeEventListener("blur", stop);
    };
  }, [playing]);

  return (
    <section aria-label="Bread Catcher" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold">Bread Catcher</h2>
        <span>TIME {Math.ceil(duration - game.elapsed)}</span>
        <span>SCORE {game.score}</span>
      </div>
      <svg viewBox={`0 0 ${boardWidth} ${boardHeight}`} aria-label="Game area" className="w-full bg-neutral-800">
        {game.breads.map((bread, index) => (
          <image key={index} href="/game/bread.svg" width={breadWidth} height={breadHeight}
            x={Math.round(bread.x)} y={Math.round(bread.y)} />
        ))}
        {game.tnt.map((item, index) => (
          <image key={index} href="/game/tnt.svg" width={breadWidth} height={breadHeight}
            x={Math.round(item.x)} y={Math.round(item.y)} />
        ))}
        <image href="/game/basket.svg" width={basketWidth} height={basketHeight}
          x={Math.round(game.basketX)} y={basketY} />
      </svg>
      {playing ? (
        <div className="flex gap-4">
          {[-1, 1].map(move => (
            <button key={move} type="button" aria-label={move === -1 ? "Move left" : "Move right"}
              className="button h-12 flex-1 touch-none select-none"
              onPointerDown={event => {
                event.currentTarget.setPointerCapture(event.pointerId);
                direction.current = move;
              }}
              onLostPointerCapture={() => { direction.current = 0; }}>
              {move === -1 ? "◀" : "▶"}
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-2" aria-live="polite">
          {game.result && <p className="font-bold">{game.result === "won" ? "You won!" : "Game over."}</p>}
          {attempt.wins !== undefined && (
            <p>Wins: {attempt.wins.toString()}{requiredWins !== undefined && ` / ${requiredWins}`}</p>
          )}
          {game.result === "won" && !attempt.recorded && (
            <button type="button" className="button" disabled={!attempt.canRecord}
              onClick={() => attempt.submit("win")}>
              {attempt.winLabel}
            </button>
          )}
          {attempt.recorded && <p>Win recorded.</p>}
          <p>Survive {duration} seconds. Catch at least {targetScore} loaves. Avoid TNT.</p>
          <p>One attempt every 24 hours. Starting burns 5 BAKE.</p>
          {attempt.message && <p>{attempt.message}</p>}
          {attempt.error && <p role="alert">{attempt.error}</p>}
          <button type="button" className="button" disabled={!attempt.canSubmit}
            onClick={() => {
              setRound(initialGame);
              attempt.submit("start");
            }}>
            {attempt.label}
          </button>
        </div>
      )}
    </section>
  );
}
