import React from 'react';
import { Tile } from '../hooks/useGame2048';

interface GameTileProps {
  tile: Tile | null;
}

// 获取方块颜色样式
const getTileStyle = (value: number): string => {
  const styles: { [key: number]: string } = {
    2: 'bg-gray-100 text-gray-800',
    4: 'bg-gray-200 text-gray-800',
    8: 'bg-orange-200 text-white',
    16: 'bg-orange-300 text-white',
    32: 'bg-orange-400 text-white',
    64: 'bg-orange-500 text-white',
    128: 'bg-yellow-300 text-white text-2xl',
    256: 'bg-yellow-400 text-white text-2xl',
    512: 'bg-yellow-500 text-white text-2xl',
    1024: 'bg-red-400 text-white text-xl',
    2048: 'bg-red-500 text-white text-xl font-bold'
  };
  
  return styles[value] || 'bg-red-600 text-white text-lg font-bold';
};

// 获取文字大小样式
const getTextSize = (value: number): string => {
  if (value >= 1024) return 'text-xl';
  if (value >= 128) return 'text-2xl';
  return 'text-3xl';
};

export const GameTile: React.FC<GameTileProps> = ({ tile }) => {
  if (!tile) {
    return (
      <div className="w-16 h-16 bg-gray-300 rounded-md flex items-center justify-center border-2 border-gray-400">
      </div>
    );
  }

  const baseStyle = "w-16 h-16 rounded-md flex items-center justify-center font-bold border-2 border-gray-400 transition-all duration-200";
  const colorStyle = getTileStyle(tile.value);
  const textSize = getTextSize(tile.value);
  const animationStyle = tile.isNew ? 'scale-110 animate-pulse' : '';
  const mergedStyle = tile.isMerged ? 'animate-bounce' : '';

  return (
    <div 
      className={`${baseStyle} ${colorStyle} ${textSize} ${animationStyle} ${mergedStyle}`}
    >
      {tile.value}
    </div>
  );
};