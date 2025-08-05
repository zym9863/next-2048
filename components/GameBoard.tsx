'use client';

import React from 'react';
import { GameTile } from './GameTile';
import { Tile, Direction } from '../hooks/useGame2048';

interface GameBoardProps {
  tiles: Tile[];
  onMove: (direction: Direction) => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({ tiles, onMove }) => {
  // 触摸事件处理
  const [touchStart, setTouchStart] = React.useState<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    setTouchStart({ x: touch.clientX, y: touch.clientY });
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart) return;
    
    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStart.x;
    const deltaY = touch.clientY - touchStart.y;
    const minSwipeDistance = 30;
    
    // 判断滑动方向
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      // 水平滑动
      if (Math.abs(deltaX) > minSwipeDistance) {
        if (deltaX > 0) {
          onMove(Direction.RIGHT);
        } else {
          onMove(Direction.LEFT);
        }
      }
    } else {
      // 垂直滑动
      if (Math.abs(deltaY) > minSwipeDistance) {
        if (deltaY > 0) {
          onMove(Direction.DOWN);
        } else {
          onMove(Direction.UP);
        }
      }
    }
    
    setTouchStart(null);
  };

  // 渲染所有格子（16个位置）
  const renderBoard = () => {
    const boardCells = [];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        const tile = tiles.find(t => t.row === row && t.col === col);
        boardCells.push(
          <div key={`${row}-${col}`} className="relative">
            {/* 背景格子 */}
            <div className="w-16 h-16 bg-gradient-to-br from-gray-200 via-gray-100 to-gray-200 rounded-lg border border-gray-300 shadow-inner relative overflow-hidden">
              {/* 微妙的高光效果 */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
            </div>
            {/* 方块（如果存在） */}
            {tile && (
              <div className="absolute inset-0">
                <GameTile tile={tile} />
              </div>
            )}
          </div>
        );
      }
    }
    return boardCells;
  };

  return (
    <div 
      className="bg-gradient-to-br from-gray-500 via-gray-400 to-gray-500 p-3 rounded-2xl shadow-luxury cursor-pointer select-none relative overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{ touchAction: 'none' }}
    >
      {/* 棋盘装饰效果 */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-2xl"></div>
      <div className="absolute inset-0 bg-gradient-to-tl from-black/5 to-transparent rounded-2xl"></div>
      
      {/* 棋盘网格 */}
      <div className="grid grid-cols-4 gap-2 relative z-10">
        {renderBoard()}
      </div>
    </div>
  );
};