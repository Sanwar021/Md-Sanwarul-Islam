import { useState } from "react";

export default function GamesPage() {
  const [cells, setCells] = useState<string[]>(Array(9).fill(""));
  const player = cells.filter(Boolean).length % 2 ? "O" : "X";
  const win = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].find(([a,b,c]) => cells[a] && cells[a] === cells[b] && cells[b] === cells[c]);
  return <section className="section container"><h1>Games</h1><h2>Tic-tac-toe</h2>
    <p aria-live="polite">{win ? cells[win[0]] + " wins" : cells.every(Boolean) ? "Draw" : player + " to play"}</p>
    <div style={{display:"grid", gridTemplateColumns:"repeat(3, 64px)", margin:"20px 0"}}>
      {cells.map((value,i) => <button key={i} style={{height:64,fontSize:28}} disabled={!!win || !!value} aria-label={`Square ${i+1}, ${value || "empty"}`} onClick={() => setCells(cells.map((v,j) => i === j ? player : v))}>{value}</button>)}
    </div><button className="button" onClick={() => setCells(Array(9).fill(""))}>New game</button></section>;
}
