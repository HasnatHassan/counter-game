import type { Board, Player, GameStatus } from '../types/game';
import { BOARD_ROWS, BOARD_COLS } from '../types/game';

export const createEmptyBoard = (): Board => {
  return Array(BOARD_ROWS).fill(null).map(() => Array(BOARD_COLS).fill(null));
};

export const getNextPlayer = (currentPlayer: Player): Player => {
  return currentPlayer === 'red' ? 'black' : 'red';
};

export const isValidMove = (board: Board, col: number): boolean => {
  return board[0][col] === null;
};

export const makeMove = (board: Board, col: number, player: Player): Board => {
  const newBoard = board.map(row => [...row]);
  
  for (let row = BOARD_ROWS - 1; row >= 0; row--) {
    if (newBoard[row][col] === null) {
      newBoard[row][col] = player;
      break;
    }
  }
  
  return newBoard;
};

export const checkWinner = (board: Board): Player | null => {
  
  for (let row = 0; row < BOARD_ROWS; row++) {
    const player = board[row][0];
    if (player &&
        board[row][1] === player &&
        board[row][2] === player &&
        board[row][3] === player) {
      return player;
    }
  }

  for (let col = 0; col < BOARD_COLS; col++) {
    const player = board[0][col];
    if (player &&
        board[1][col] === player &&
        board[2][col] === player &&
        board[3][col] === player) {
      return player;
    }
  }

  const mainDiagonalPlayer = board[0][0];
  if (mainDiagonalPlayer &&
      board[1][1] === mainDiagonalPlayer &&
      board[2][2] === mainDiagonalPlayer &&
      board[3][3] === mainDiagonalPlayer) {
    return mainDiagonalPlayer;
  }

  const antiDiagonalPlayer = board[0][3];
  if (antiDiagonalPlayer &&
      board[1][2] === antiDiagonalPlayer &&
      board[2][1] === antiDiagonalPlayer &&
      board[3][0] === antiDiagonalPlayer) {
    return antiDiagonalPlayer;
  }

  return null;
};

export const isBoardFull = (board: Board): boolean => {
  return board[0].every(cell => cell !== null);
};

export const getGameStatus = (board: Board): GameStatus => {
  const winner = checkWinner(board);
  if (winner) return 'won';
  if (isBoardFull(board)) return 'draw';
  return 'playing';
};