import React from 'react';

interface GameScoreProps {
  score: number;
  bestScore: number;
  onRestart: () => void;
}

export const GameScore: React.FC<GameScoreProps> = ({ score, bestScore, onRestart }) => {
  return (
    <div className="flex flex-col items-center gap-6 mb-8">
      {/* 游戏标题 */}
      <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 mb-2 drop-shadow-lg">
        2048
      </h1>
      
      {/* 分数显示 */}
      <div className="flex gap-6">
        <div className="glass-effect px-6 py-4 rounded-2xl shadow-luxury interactive-hover group">
          <div className="text-sm text-gray-700 font-semibold mb-1 group-hover:text-gray-900 transition-colors">当前分数</div>
          <div className="text-3xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors">
            {score.toLocaleString()}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
        
        <div className="glass-effect px-6 py-4 rounded-2xl shadow-luxury interactive-hover group relative overflow-hidden">
          <div className="text-sm text-amber-700 font-semibold mb-1 group-hover:text-amber-900 transition-colors">最佳分数</div>
          <div className="text-3xl font-bold text-amber-800 group-hover:text-amber-900 transition-colors">
            {bestScore.toLocaleString()}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-orange-400/20 rounded-2xl"></div>
          {bestScore > 0 && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full animate-pulse"></div>
          )}
        </div>
      </div>
      
      {/* 重新开始按钮 */}
      <button
        onClick={onRestart}
        className="group bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-2xl shadow-luxury interactive-hover relative overflow-hidden transition-all duration-300"
      >
        <span className="relative z-10 flex items-center gap-2">
          <svg 
            className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          重新开始
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </button>
      
      {/* 游戏说明 */}
      <div className="text-center text-sm text-gray-600 max-w-md bg-white/50 backdrop-blur-sm rounded-xl p-4 shadow-md">
        <div className="flex items-center justify-center gap-4 mb-3">
          <div className="flex items-center gap-1 text-xs">
            <kbd className="px-2 py-1 bg-white rounded border shadow-sm">↑</kbd>
            <kbd className="px-2 py-1 bg-white rounded border shadow-sm">↓</kbd>
            <kbd className="px-2 py-1 bg-white rounded border shadow-sm">←</kbd>
            <kbd className="px-2 py-1 bg-white rounded border shadow-sm">→</kbd>
          </div>
          <span className="text-gray-400">或</span>
          <div className="flex items-center gap-1 text-xs">
            <kbd className="px-2 py-1 bg-white rounded border shadow-sm">W</kbd>
            <kbd className="px-2 py-1 bg-white rounded border shadow-sm">A</kbd>
            <kbd className="px-2 py-1 bg-white rounded border shadow-sm">S</kbd>
            <kbd className="px-2 py-1 bg-white rounded border shadow-sm">D</kbd>
          </div>
        </div>
        <p className="mb-2 font-medium text-gray-700">使用键盘或滑动屏幕移动方块</p>
        <p className="text-gray-600">合并相同数字，挑战 <span className="font-bold text-amber-600">2048</span>！</p>
      </div>
    </div>
  );
};