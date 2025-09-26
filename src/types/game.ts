export type Player = 'red' | 'black';

export type CellValue = Player | null;

export type Board = CellValue[][];

export type GameStatus = 'playing' | 'won' | 'draw';

export interface GameState {
  board: Board;
  currentPlayer: Player;
  status: GameStatus;
  winner: Player | null;
}

export interface Position {
  row: number;
  col: number;
}

export const BOARD_ROWS = 4;
export const BOARD_COLS = 4;
export const WINNING_LENGTH = 4;