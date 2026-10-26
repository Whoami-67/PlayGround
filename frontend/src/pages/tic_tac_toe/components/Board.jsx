import { useState } from "react";
import Square from "./Square";
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
const Board = () => {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every((square) => square !== null);
  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else if (isDraw) {
    status = "平局！双方打成平手";
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }
  const handleClick = (index) => {
    if (squares[index] || calculateWinner(squares)) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[index] = "X";
    } else {
      nextSquares[index] = "O";
    }
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  };
  const handleClear = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  };
  return (
    <div className="mx-auto max-w-md px-4 py-10 text-center font-gothic text-ink">
      <p className="text-lg text-ink-soft">{status}</p>
      <div className="mx-auto mt-6 grid w-fit grid-cols-3 gap-1">
        {squares.map((value, index) => (
          <Square
            key={index}
            value={value}
            onSquareClick={() => handleClick(index)}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={handleClear}
        className="mt-6 rounded-md border border-line-strong bg-white px-4 py-2 text-sm text-ink-soft transition hover:border-brand hover:text-brand"
      >
        重新开始
      </button>
    </div>
  );
};
export default Board;
