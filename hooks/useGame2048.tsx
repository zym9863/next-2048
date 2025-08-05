'use client';

import { useState, useCallback, useEffect } from 'react';

// 游戏方块类型
export type Tile = {
  id: number;
  value: number;
  row: number;
  col: number;
  isNew?: boolean;
  isMerged?: boolean;
};

// 游戏状态类型
export type GameState = {
  board: (Tile | null)[][];
  score: number;
  bestScore: number;
  gameOver: boolean;
  gameWon: boolean;
  tiles: Tile[];
};

// 移动方向枚举
export enum Direction {
  UP = 'UP',
  DOWN = 'DOWN',
  LEFT = 'LEFT',
  RIGHT = 'RIGHT'
}

// 初始化空棋盘
const createEmptyBoard = (): (Tile | null)[][] => {
  return Array(4).fill(null).map(() => Array(4).fill(null));
};

// 生成随机方块
let tileId = 0;
const createRandomTile = (board: (Tile | null)[][], isInitial = false): Tile | null => {
  const emptyCells: { row: number; col: number }[] = [];
  
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      if (!board[row][col]) {
        emptyCells.push({ row, col });
      }
    }
  }
  
  if (emptyCells.length === 0) return null;
  
  const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  const value = isInitial ? 2 : (Math.random() < 0.9 ? 2 : 4);
  
  return {
    id: ++tileId,
    value,
    row: randomCell.row,
    col: randomCell.col,
    isNew: !isInitial
  };
};

// 初始化游戏状态
const initializeBoard = (): GameState => {
  const board = createEmptyBoard();
  const tiles: Tile[] = [];
  
  // 添加两个初始方块
  for (let i = 0; i < 2; i++) {
    const tile = createRandomTile(board, true);
    if (tile) {
      board[tile.row][tile.col] = tile;
      tiles.push(tile);
    }
  }
  
  // 安全地获取localStorage中的最佳分数
  const bestScore = typeof window !== 'undefined' 
    ? parseInt(localStorage.getItem('2048-best-score') || '0')
    : 0;
  
  return {
    board,
    score: 0,
    bestScore,
    gameOver: false,
    gameWon: false,
    tiles
  };
};

// 检查是否可以移动
const canMove = (board: (Tile | null)[][], direction: Direction): boolean => {
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const tile = board[row][col];
      if (!tile) continue;
      
      let newRow = row;
      let newCol = col;
      
      switch (direction) {
        case Direction.UP:
          newRow = row - 1;
          break;
        case Direction.DOWN:
          newRow = row + 1;
          break;
        case Direction.LEFT:
          newCol = col - 1;
          break;
        case Direction.RIGHT:
          newCol = col + 1;
          break;
      }
      
      if (newRow >= 0 && newRow < 4 && newCol >= 0 && newCol < 4) {
        const targetTile = board[newRow][newCol];
        if (!targetTile || targetTile.value === tile.value) {
          return true;
        }
      }
    }
  }
  return false;
};

// 移动方块
const moveTiles = (board: (Tile | null)[][], direction: Direction): { 
  newBoard: (Tile | null)[][]; 
  score: number; 
  moved: boolean;
  tiles: Tile[];
} => {
  const newBoard = createEmptyBoard();
  const tiles: Tile[] = [];
  let score = 0;
  let moved = false;
  
  // 重置合并标记
  board.forEach(row => {
    row.forEach(tile => {
      if (tile) tile.isMerged = false;
    });
  });
  
  const processLine = (line: (Tile | null)[], reverse = false): (Tile | null)[] => {
    const filtered = line.filter(tile => tile !== null);
    if (reverse) filtered.reverse();
    
    const result: (Tile | null)[] = [];
    let i = 0;
    
    while (i < filtered.length) {
      const current = filtered[i];
      const next = filtered[i + 1];
      
      if (next && current.value === next.value && !current.isMerged && !next.isMerged) {
        // 合并方块
        const mergedTile: Tile = {
          ...current,
          value: current.value * 2,
          isMerged: true
        };
        result.push(mergedTile);
        score += mergedTile.value;
        i += 2;
      } else {
        result.push(current);
        i += 1;
      }
    }
    
    // 填充空位
    while (result.length < 4) {
      result.push(null);
    }
    
    if (reverse) result.reverse();
    return result;
  };
  
  if (direction === Direction.LEFT || direction === Direction.RIGHT) {
    for (let row = 0; row < 4; row++) {
      const line = board[row].slice();
      const newLine = processLine(line, direction === Direction.RIGHT);
      
      for (let col = 0; col < 4; col++) {
        const oldTile = board[row][col];
        const newTile = newLine[col];
        
        if (!oldTile && newTile) moved = true;
        if (oldTile && newTile && (oldTile.value !== newTile.value || oldTile.id !== newTile.id)) moved = true;
        if (oldTile && !newTile) moved = true;
        
        if (newTile) {
          const updatedTile = { ...newTile, row, col };
          newBoard[row][col] = updatedTile;
          tiles.push(updatedTile);
        }
      }
    }
  } else {
    for (let col = 0; col < 4; col++) {
      const line = board.map(row => row[col]);
      const newLine = processLine(line, direction === Direction.DOWN);
      
      for (let row = 0; row < 4; row++) {
        const oldTile = board[row][col];
        const newTile = newLine[row];
        
        if (!oldTile && newTile) moved = true;
        if (oldTile && newTile && (oldTile.value !== newTile.value || oldTile.id !== newTile.id)) moved = true;
        if (oldTile && !newTile) moved = true;
        
        if (newTile) {
          const updatedTile = { ...newTile, row, col };
          newBoard[row][col] = updatedTile;
          tiles.push(updatedTile);
        }
      }
    }
  }
  
  return { newBoard, score, moved, tiles };
};

// 检查游戏是否结束
const checkGameOver = (board: (Tile | null)[][]): boolean => {
  // 检查是否有空位
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      if (!board[row][col]) return false;
    }
  }
  
  // 检查是否可以合并
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const tile = board[row][col];
      if (!tile) continue;
      
      // 检查右边
      if (col < 3 && board[row][col + 1]?.value === tile.value) return false;
      // 检查下边
      if (row < 3 && board[row + 1][col]?.value === tile.value) return false;
    }
  }
  
  return true;
};

// 检查是否获胜
const checkGameWon = (tiles: Tile[]): boolean => {
  return tiles.some(tile => tile.value === 2048);
};

export const useGame2048 = () => {
  const [gameState, setGameState] = useState<GameState>(initializeBoard);
  
  // 移动方块
  const move = useCallback((direction: Direction) => {
    if (gameState.gameOver) return;
    
    if (!canMove(gameState.board, direction)) return;
    
    const { newBoard, score: moveScore, moved, tiles } = moveTiles(gameState.board, direction);
    
    if (!moved) return;
    
    // 添加新方块
    const newTile = createRandomTile(newBoard);
    if (newTile) {
      newBoard[newTile.row][newTile.col] = newTile;
      tiles.push(newTile);
    }
    
    const newScore = gameState.score + moveScore;
    const newBestScore = Math.max(gameState.bestScore, newScore);
    
    // 保存最佳分数到本地存储
    if (newBestScore > gameState.bestScore && typeof window !== 'undefined') {
      localStorage.setItem('2048-best-score', newBestScore.toString());
    }
    
    const gameOver = checkGameOver(newBoard);
    const gameWon = !gameState.gameWon && checkGameWon(tiles);
    
    setGameState({
      board: newBoard,
      score: newScore,
      bestScore: newBestScore,
      gameOver,
      gameWon,
      tiles
    });
  }, [gameState]);
  
  // 重新开始游戏
  const restart = useCallback(() => {
    setGameState(initializeBoard());
  }, []);
  
  // 键盘事件处理
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (gameState.gameOver) return;
      
      switch (event.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          event.preventDefault();
          move(Direction.UP);
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          event.preventDefault();
          move(Direction.DOWN);
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          event.preventDefault();
          move(Direction.LEFT);
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          event.preventDefault();
          move(Direction.RIGHT);
          break;
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [move, gameState.gameOver]);
  
  return {
    gameState,
    move,
    restart
  };
};