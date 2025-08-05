import React from 'react';
import { Tile } from '../hooks/useGame2048';

interface GameTileProps {
  tile: Tile | null;
}

// 获取方块颜色样式 - 全新现代化配色
const getTileStyle = (value: number): string => {
  const styles: { [key: number]: string } = {
    2: 'bg-gradient-to-br from-slate-100 to-slate-200 text-slate-700 border-slate-300',
    4: 'bg-gradient-to-br from-blue-100 to-blue-200 text-blue-800 border-blue-300',
    8: 'bg-gradient-to-br from-emerald-300 to-emerald-400 text-white border-emerald-500',
    16: 'bg-gradient-to-br from-orange-300 to-orange-400 text-white border-orange-500',
    32: 'bg-gradient-to-br from-red-400 to-red-500 text-white border-red-600',
    64: 'bg-gradient-to-br from-purple-400 to-purple-500 text-white border-purple-600',
    128: 'bg-gradient-to-br from-yellow-400 to-yellow-500 text-white border-yellow-600 shimmer-effect',
    256: 'bg-gradient-to-br from-pink-400 to-pink-500 text-white border-pink-600 shimmer-effect',
    512: 'bg-gradient-to-br from-indigo-400 to-indigo-500 text-white border-indigo-600 shimmer-effect',
    1024: 'bg-gradient-to-br from-cyan-400 to-cyan-500 text-white border-cyan-600 shimmer-effect',
    2048: 'bg-gradient-to-br from-amber-400 via-yellow-400 to-orange-400 text-white border-amber-500 shimmer-effect'
  };
  
  return styles[value] || 'bg-gradient-to-br from-violet-500 to-purple-600 text-white border-violet-700 shimmer-effect';
};

// 获取文字大小样式
const getTextSize = (value: number): string => {
  if (value >= 1024) return 'text-lg';
  if (value >= 128) return 'text-xl';
  if (value >= 16) return 'text-2xl';
  return 'text-3xl';
};

// 获取特殊效果样式
const getSpecialEffects = (tile: Tile): string => {
  let effects = [];
  
  if (tile.isNew) {
    effects.push('tile-new');
  }
  
  if (tile.isMerged) {
    effects.push('tile-merged');
  }
  
  if (tile.value >= 128) {
    effects.push('floating-animation');
  }
  
  return effects.join(' ');
};

export const GameTile: React.FC<GameTileProps> = ({ tile }) => {
  if (!tile) {
    return (
      <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center border border-gray-300 shadow-inner">
      </div>
    );
  }

  const baseStyle = "w-16 h-16 rounded-lg flex items-center justify-center font-bold transition-all duration-300 transform-gpu shadow-tile";
  const colorStyle = getTileStyle(tile.value);
  const textSize = getTextSize(tile.value);
  const specialEffects = getSpecialEffects(tile);

  return (
    <div 
      className={`${baseStyle} ${colorStyle} ${textSize} ${specialEffects}`}
      style={{
        backgroundSize: '200% 200%',
        textShadow: tile.value >= 8 ? '0 1px 2px rgba(0,0,0,0.3)' : 'none'
      }}
    >
      <span className="relative z-10 drop-shadow-sm">
        {tile.value}
      </span>
    </div>
  );
};