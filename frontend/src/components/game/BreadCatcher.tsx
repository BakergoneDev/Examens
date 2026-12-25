"use client";

import { attemptPrice } from "@/lib/game-contract";
import Icon from "@/components/layout/Icon";
import WinProgress from "@/components/rewards/WinProgress";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useGame } from "@/hooks/useGame";
import { useRequiredWins } from "@/hooks/useGoldenBreadPass";
import {
  basketHeight, basketWidth, basketY, boardHeight, boardWidth,
  breadHeight, breadWidth, duration, initialGame, step, targetScore,
} from "@/lib/game";

export default function BreadCatcher({ faucet }: { faucet: ReactNode }) {
  const [round, setRound] = useState(initialGame);
  const attempt = useGame(round.result === "won");
  const { data: requiredWins } = useRequiredWins();
  const game = attempt.started ? round : initialGame;
  const playing = attempt.started && !game.result;
  const remaining = Math.ceil(duration - game.elapsed);
  const minutes = Math.floor(remaining / 60);
  const seconds = String(remaining % 60).padStart(2, "0");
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
    <div className="panels">
      <div className="panel flex flex-col justify-between gap-3">
        {faucet}
        <div className="space-y-2">
          <p>Golden Bread Pass</p>
          {attempt.wins !== undefined && <WinProgress wins={attempt.wins} required={requiredWins} />}
          <p>One attempt every 24 hours. Starting burns {attemptPrice}.</p>
        </div>
      </div>
      <section aria-label="Bread Catcher" className="game panel">
        <h2><Icon name="gamepad" />Bread Catcher</h2>
        <p>Survive {duration} seconds. Catch at least {targetScore} loaves. Avoid TNT.</p>
        <div className="board">
          <div className="flex justify-between">
            <span>Score <b>{game.score}</b> / {targetScore}</span>
            <span>Time <b>{minutes}:{seconds}</b></span>
          </div>
          <svg viewBox={`0 0 ${boardWidth} ${boardHeight}`} aria-label="Game area" className="w-full">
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
        </div>
        {playing ? (
          <div className="movement flex items-center gap-3">
            <span>Move basket</span>
            {[-1, 1].map(move => (
              <button key={move} type="button" aria-label={move === -1 ? "Move left" : "Move right"}
                aria-keyshortcuts={move === -1 ? "ArrowLeft" : "ArrowRight"}
                className="button secondary h-12 flex-1 touch-none select-none"
                onPointerDown={event => {
                  event.currentTarget.setPointerCapture(event.pointerId);
                  direction.current = move;
                }}
                onLostPointerCapture={() => { direction.current = 0; }}>
                {move === -1 ? "←" : "→"}
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-2" aria-live="polite">
            {game.result && <p className="font-bold">{game.result === "won" ? "You won!" : "Game over."}</p>}
            {game.result === "won" && !attempt.recorded && (
              <button type="button" className="button" disabled={!attempt.canRecord}
                onClick={() => attempt.submit("win")}>
                {attempt.winLabel}
              </button>
            )}
            {attempt.recorded && <p>Win recorded.</p>}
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
    </div>
  );
}
