import React, { useState, useEffect } from 'react';

type Player = 'X' | 'O' | null;
type Board = Player[];

interface GameState {
  board: Board;
  currentPlayer: Player;
  winner: Player;
  isGameOver: boolean;
}

const TicTacToe: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    board: Array(9).fill(null),
    currentPlayer: 'X',
    winner: null,
    isGameOver: false,
  });

  const [scores, setScores] = useState({ X: 0, O: 0, ties: 0 });

  // Check for winner
  const checkWinner = (board: Board): Player => {
    const winningCombinations = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
      [0, 4, 8], [2, 4, 6], // Diagonals
    ];

    for (const combination of winningCombinations) {
      const [a, b, c] = combination;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }

    return null;
  };

  // Check if board is full (tie game)
  const isBoardFull = (board: Board): boolean => {
    return board.every(cell => cell !== null);
  };

  // Handle cell click
  const handleCellClick = (index: number) => {
    if (gameState.board[index] || gameState.isGameOver) {
      return;
    }

    const newBoard = [...gameState.board];
    newBoard[index] = gameState.currentPlayer;

    const winner = checkWinner(newBoard);
    const isGameOver = winner !== null || isBoardFull(newBoard);

    setGameState({
      board: newBoard,
      currentPlayer: gameState.currentPlayer === 'X' ? 'O' : 'X',
      winner,
      isGameOver,
    });
  };

  // Update scores when game ends
  useEffect(() => {
    if (gameState.isGameOver) {
      if (gameState.winner) {
        setScores(prev => ({
          ...prev,
          [gameState.winner!]: prev[gameState.winner!] + 1,
        }));
      } else {
        setScores(prev => ({ ...prev, ties: prev.ties + 1 }));
      }
    }
  }, [gameState.isGameOver, gameState.winner]);

  // Reset game
  const resetGame = () => {
    setGameState({
      board: Array(9).fill(null),
      currentPlayer: 'X',
      winner: null,
      isGameOver: false,
    });
  };

  // Reset scores
  const resetScores = () => {
    setScores({ X: 0, O: 0, ties: 0 });
  };

  const renderCell = (index: number) => {
    const cellValue = gameState.board[index];
    return (
      <button
        key={index}
        className={`tic-tac-toe-cell ${cellValue ? 'filled' : ''} ${
          cellValue === 'X' ? 'player-x' : cellValue === 'O' ? 'player-o' : ''
        }`}
        onClick={() => handleCellClick(index)}
        disabled={gameState.isGameOver || cellValue !== null}
      >
        {cellValue}
      </button>
    );
  };

  const getGameStatus = () => {
    if (gameState.winner) {
      return `🎉 Player ${gameState.winner} wins!`;
    } else if (gameState.isGameOver) {
      return `🤝 It's a tie!`;
    } else {
      return `Current player: ${gameState.currentPlayer}`;
    }
  };

  return (
    <div className="tic-tac-toe-container">
      <h2>Tic Tac Toe</h2>
      
      <div className="game-info">
        <div className="status">
          <h3>{getGameStatus()}</h3>
        </div>
        
        <div className="scores">
          <h4>Score Board</h4>
          <div className="score-grid">
            <div className="score-item">
              <span className="score-label">Player X:</span>
              <span className="score-value">{scores.X}</span>
            </div>
            <div className="score-item">
              <span className="score-label">Player O:</span>
              <span className="score-value">{scores.O}</span>
            </div>
            <div className="score-item">
              <span className="score-label">Ties:</span>
              <span className="score-value">{scores.ties}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="tic-tac-toe-board">
        {gameState.board.map((_, index) => renderCell(index))}
      </div>

      <div className="game-controls">
        <button 
          className="button reset-game" 
          onClick={resetGame}
        >
          New Game
        </button>
        <button 
          className="button reset-scores" 
          onClick={resetScores}
        >
          Reset Scores
        </button>
      </div>
    </div>
  );
};

export default TicTacToe;