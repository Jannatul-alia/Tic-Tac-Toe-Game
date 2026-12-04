
// import { useEffect, useState } from "react";
// import confetti from "canvas-confetti";
// import "./App.css";

// // Finds the Winning Combination for a 5x5 Board
// function calculateWinner(board) {
//   const size = 5;

//   const directions = [
//     [0, 1],  // Horizontal
//     [1, 0],  // Vertical
//     [1, 1],  // Diagonal
//     [1, -1], // Reverse Diagonal
//   ];

//   for (let row = 0; row < size; row++) {
//     for (let col = 0; col < size; col++) {
//       const index = row * size + col;
//       const player = board[index];

//       if (!player) continue;

//       for (const [dr, dc] of directions) {
//         const winningCells = [];

//         for (let step = 0; step < 5; step++) {
//           const newRow = row + dr * step;
//           const newCol = col + dc * step;

//           if (
//             newRow < 0 || newRow >= size ||
//             newCol < 0 || newCol >= size ||
//             board[newRow * size + newCol] !== player
//           ) {
//             break;
//           }

//           winningCells.push(newRow * size + newCol);
//         }

//         if (winningCells.length === 5) {
//           return {
//             winner: player,
//             cells: winningCells,
//           };
//         }
//       }
//     }
//   }

//   return null;
// }

// function App() {
//   const [board, setBoard] = useState(Array(25).fill(null));
//   const [xIsNext, setXIsNext] = useState(true);

//   const result = calculateWinner(board);
//   const winner = result?.winner;
//   const winningCells = result?.cells || [];

//   const isDraw = !winner && board.every(Boolean);

//   // Confetti Animation When a Player Wins
//   useEffect(() => {
//     if (!winner) return;

//     const end = Date.now() + 3000;

//     const timer = setInterval(() => {
//       confetti({
//         particleCount: 7,
//         spread: 75,
//         startVelocity: 35,
//         origin: {
//           x: Math.random(),
//           y: Math.random() * 0.5,
//         },
//       });

//       if (Date.now() > end) {
//         clearInterval(timer);
//       }
//     }, 200);

//     return () => clearInterval(timer);
//   }, [winner]);

//   // Handle Square Click
//   function handleClick(index) {
//     if (board[index] || winner || isDraw) {
//       return;
//     }

//     const nextBoard = [...board];

//     nextBoard[index] = xIsNext ? "X" : "O";

//     setBoard(nextBoard);
//     setXIsNext(!xIsNext);
//   }

//   // Restart the Game
//   function restartGame() {
//     setBoard(Array(25).fill(null));
//     setXIsNext(true);
//   }

//   let status;

//   if (winner) {
//     status = `${winner} Winner! 🎉`;
//   } else if (isDraw) {
//     status = "Game Draw! 🤝";
//   } else {
//     status = `Player ${xIsNext ? "X" : "O"}'s Turn`;
//   }

//   return (
//     <div className="game-container">

//       <h1 className="game-title">
//         Tic Tac Toe Game
//       </h1>

//       <p className="subtitle">
//         {/* 5 × 5 Ultimate Challenge */}
//         Developed by ~ Jannatul Alia
//       </p>

//       <div className={`status ${winner ? "winner" : ""}`}>
//         {status}
//       </div>

//       <div className={`board ${winner ? "game-won" : ""}`}>

//         {board.map((value, index) => (
//           <button
//             key={index}
//             className={`
//               square
//               ${value === "X" ? "cross" : ""}
//               ${value === "O" ? "zero" : ""}
//               ${winningCells.includes(index) ? "winning-square" : ""}
//             `}
//             onClick={() => handleClick(index)}
//             disabled={Boolean(value) || Boolean(winner) || isDraw}
//           >
//             {value}
//           </button>
//         ))}

//         {/* Winning Line */}
//         {result && (
//           <svg
//             className="winning-line"
//             viewBox="0 0 500 500"
//           >
//             <line
//               x1={(winningCells[0] % 5) * 100 + 50}
//               y1={Math.floor(winningCells[0] / 5) * 100 + 50}
//               x2={(winningCells[4] % 5) * 100 + 50}
//               y2={Math.floor(winningCells[4] / 5) * 100 + 50}
//             />
//           </svg>
//         )}

//       </div>

//       {(winner || isDraw) && (
//         <div className="celebration">
//           {winner
//             ? `🏆 Congratulations! ${winner} is the Champion! 🎆`
//             : "🤝 Great Game! It's a Draw!"}
//         </div>
//       )}

//       <button className="restart-btn" onClick={restartGame}>
//         ↻ Restart Game
//       </button>

//       <p className="game-rule">
//          Get 5 in a row — Horizontal, Vertical or Diagonal to Win!
//       </p>

//     </div>
//   );
// }

// export default App;


// updated 3*3box

import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import "./App.css";

// 3x3 board-এর winner খুঁজে বের করে
function calculateWinner(board) {
  const size = 3;

  const directions = [
    [0, 1],  // Horizontal
    [1, 0],  // Vertical
    [1, 1],  // Diagonal \
    [1, -1], // Diagonal /
  ];

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const player = board[row * size + col];

      if (!player) continue;

      for (const [dr, dc] of directions) {
        const winningCells = [];

        for (let step = 0; step < 3; step++) {
          const newRow = row + dr * step;
          const newCol = col + dc * step;

          if (
            newRow < 0 || newRow >= size ||
            newCol < 0 || newCol >= size ||
            board[newRow * size + newCol] !== player
          ) {
            break;
          }

          winningCells.push(newRow * size + newCol);
        }

        if (winningCells.length === 3) {
          return { winner: player, cells: winningCells };
        }
      }
    }
  }

  return null;
}

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const result = calculateWinner(board);
  const winner = result?.winner;
  const winningCells = result?.cells || [];
  const isDraw = !winner && board.every(Boolean);

  // Winner হলে confetti দেখাবে
  useEffect(() => {
    if (!winner) return;

    const end = Date.now() + 3000;

    const timer = setInterval(() => {
      confetti({
        particleCount: 10,
        spread: 80,
        origin: {
          x: Math.random(),
          y: Math.random() * 0.5,
        },
      });

      if (Date.now() > end) {
        clearInterval(timer);
      }
    }, 200);

    return () => clearInterval(timer);
  }, [winner]);

  // O-এর automatic move
  useEffect(() => {
    if (xIsNext || winner || isDraw) return;

    const timer = setTimeout(() => {
      const emptyCells = board
        .map((value, index) => value === null ? index : null)
        .filter(index => index !== null);

      if (emptyCells.length === 0) return;

      // Random একটি খালি বক্স নির্বাচন
      const randomIndex = Math.floor(
        Math.random() * emptyCells.length
      );

      const nextBoard = [...board];
      nextBoard[emptyCells[randomIndex]] = "O";

      setBoard(nextBoard);
      setXIsNext(true);
    }, 500);

    return () => clearTimeout(timer);
  }, [board, xIsNext, winner, isDraw]);

  // User শুধু X দিয়ে খেলবে
  function handleClick(index) {
    if (
      board[index] ||
      winner ||
      isDraw ||
      !xIsNext
    ) {
      return;
    }

    const nextBoard = [...board];
    nextBoard[index] = "X";

    setBoard(nextBoard);
    setXIsNext(false);
  }

  // Game Restart
  function restartGame() {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  }

  let status;

  if (winner) {
    status = `${winner} Winner! 🎉`;
  } else if (isDraw) {
    status = "Game Draw! 🤝";
  } else if (xIsNext) {
    status = "Your Turn (X)";
  } else {
    status = "Computer is thinking... (O)";
  }

  return (
    <div className="game-container">
      <h1 className="game-title">Tic Tac Toe</h1>
      <p className="subtitle">3 × 3 Single Player Game</p>

      <div className={`status ${winner ? "winner" : ""}`}>
        {status}
      </div>

      <div className="board">
        {board.map((value, index) => (
          <button
            key={index}
            className={`
              square
              ${value === "X" ? "cross" : ""}
              ${value === "O" ? "zero" : ""}
              ${winningCells.includes(index) ? "winning-square" : ""}
            `}
            onClick={() => handleClick(index)}
            disabled={
              Boolean(value) ||
              Boolean(winner) ||
              isDraw ||
              !xIsNext
            }
          >
            {value}
          </button>
        ))}

        {result && (
          <svg className="winning-line" viewBox="0 0 300 300">
            <line
              x1={(winningCells[0] % 3) * 100 + 50}
              y1={Math.floor(winningCells[0] / 3) * 100 + 50}
              x2={(winningCells[2] % 3) * 100 + 50}
              y2={Math.floor(winningCells[2] / 3) * 100 + 50}
            />
          </svg>
        )}
      </div>

      {(winner || isDraw) && (
        <div className="celebration">
          {winner
            ? `🏆 Congratulations! ${winner} is the Champion! 🎆`
            : "🤝 Great Game! It's a Draw!"}
        </div>
      )}

      <button className="restart-btn" onClick={restartGame}>
        ↻ Restart Game
      </button>

      <p className="game-rule">
        Match 3 symbols in a row to win!
      </p>
    </div>
  );
}

export default App;
