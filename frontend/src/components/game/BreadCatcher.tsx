"use client";

import { useEffect, useRef, useState } from "react";
import {
  basketHeight, basketWidth, basketY, boardHeight, boardWidth,
  breadHeight, breadWidth, initialGame, step,
} from "@/lib/game";

export default function BreadCatcher() {
  const [game, setGame] = useState(initialGame);
  const direction = useRef(0);

  useEffect(() => {
    let current = initialGame;
    let previous = performance.now();
    let frame: number;

    function update(now: number) {
      const seconds = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      current = step(current, direction.current, seconds);
      setGame(current);
      frame = requestAnimationFrame(update);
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
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("keyup", handleKey);
      window.removeEventListener("blur", stop);
    };
  }, []);

  return (
    <section aria-label="Bread Catcher" className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xl font-bold">Bread Catcher</h2>
        <span>SCORE {game.score}</span>
      </div>
      <svg viewBox={`0 0 ${boardWidth} ${boardHeight}`} aria-label="Game area" className="w-full bg-neutral-800">
        {game.breads.map((bread, index) => (
          <image key={index} href="/game/bread.svg" width={breadWidth} height={breadHeight}
            x={Math.round(bread.x)} y={Math.round(bread.y)} />
        ))}
        <image href="/game/basket.svg" width={basketWidth} height={basketHeight}
          x={Math.round(game.basketX)} y={basketY} />
      </svg>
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
    </section>
  );
}
