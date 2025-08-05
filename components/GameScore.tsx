import React from 'react';

interface GameScoreProps {
  score: number;
  bestScore: number;
  onRestart: () => void;
}

export const GameScore: React.FC<GameScoreProps> = ({ score, bestScore, onRestart }) => {
  return (
    <div className="flex flex-col items-center gap-4 mb-6">
      {/* 游戏标题 */}
      <h1 className="text-4xl font-bold text-gray-800 mb-2">2048</h1>
      
      {/* 分数显示 */}
      <div className="flex gap-4">
        <div className="bg-gray-200 px-4 py-2 rounded-lg shadow-md">
          <div className="text-sm text-gray-600 font-medium">当前分数</div>
          <div className="text-2xl font-bold text-gray-800">{score.toLocaleString()}</div>
        </div>
        
        <div className="bg-orange-200 px-4 py-2 rounded-lg shadow-md">
          <div className="text-sm text-orange-700 font-medium">最佳分数</div>
          <div className="text-2xl font-bold text-orange-800">{bestScore.toLocaleString()}</div>
        </div>
      </div>
      
      {/* 重新开始按钮 */}
      <button
        onClick={onRestart}
        className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-colors duration-200"
      >
        重新开始
      </button>
      
      {/* 游戏说明 */}
      <div className="text-center text-sm text-gray-600 max-w-md">
        <p className="mb-1">使用方向键或WASD移动方块</p>
        <p className="mb-1">手机端可以滑动屏幕控制</p>
        <p>合并相同数字达到2048!</p>
      </div>
    </div>
  );
};