import { useState } from "react";
import PageHero from "../components/PageHero";

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export default function GamesPage() {
  const [cells, setCells] = useState<string[]>(Array(9).fill(""));
  const player = cells.filter(Boolean).length % 2 ? "O" : "X";
  const win = winningLines.find(([a, b, c]) => cells[a] && cells[a] === cells[b] && cells[b] === cells[c]);
  const status = win ? `${cells[win[0]]} wins` : cells.every(Boolean) ? "Draw" : `${player} to play`;

  return (
    <div className="games-page">
      <PageHero
        eyebrow="Interactive"
        title="Tic-tac-toe."
        description="A simple local two-player game built with React."
      />
      <section className="section cream">
        <div className="container games-shell">
          <div className="games-card">
            <p className="games-status" aria-live="polite">{status}</p>
            <div className="games-board" role="group" aria-label="Tic-tac-toe board">
              {cells.map((value, i) => {
                const isWinningCell = Boolean(win?.includes(i));
                return (
                  <button
                    key={i}
                    type="button"
                    className={`games-cell${isWinningCell ? " is-win" : ""}`}
                    disabled={Boolean(win || value)}
                    aria-label={`Square ${i + 1}, ${value || "empty"}`}
                    onClick={() => setCells(cells.map((v, j) => (i === j ? player : v)))}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
            <button type="button" className="button primary" onClick={() => setCells(Array(9).fill(""))}>
              New game
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
