'use client';

import React from 'react';
import { useGame2048 } from '../hooks/useGame2048';
import { GameBoard } from './GameBoard';
import { GameScore } from './GameScore';

export const Game2048: React.FC = () => {
  const { gameState, move, restart } = useGame2048();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-4">
      <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full">
        {/* 分数和控制区域 */}
        <GameScore
          score={gameState.score}
          bestScore={gameState.bestScore}
          onRestart={restart}
        />
        
        {/* 游戏棋盘 */}
        <div className="flex justify-center mb-4">
          <GameBoard
            tiles={gameState.tiles}
            onMove={move}
          />
        </div>
        
        {/* 游戏状态提示 */}
        {gameState.gameWon && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-xl shadow-2xl text-center">
              <h2 className="text-3xl font-bold text-green-600 mb-4">🎉 恭喜你!</h2>
              <p className="text-lg text-gray-700 mb-4">你达到了2048!</p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={restart}
                  className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200"
                >
                  重新开始
                </button>
                <button
                  onClick={() => {
                    // 继续游戏，清除获胜状态
                    gameState.gameWon = false;
                  }}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200"
                >
                  继续游戏
                </button>
              </div>
            </div>
          </div>
        )}
        
        {gameState.gameOver && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-xl shadow-2xl text-center">
              <h2 className="text-3xl font-bold text-red-600 mb-4">😞 游戏结束</h2>
              <p className="text-lg text-gray-700 mb-2">没有更多移动空间了</p>
              <p className="text-md text-gray-600 mb-4">最终分数: {gameState.score.toLocaleString()}</p>
              <button
                onClick={restart}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200"
              >
                重新开始
              </button>
            </div>
          </div>
        )}
      </div>
      
      {/* 键盘提示 */}
      <div className="mt-4 text-center text-sm text-gray-600">
        <div className="grid grid-cols-3 gap-1 max-w-24 mx-auto mb-2">
          <div></div>
          <div className="bg-white px-2 py-1 rounded border text-xs">↑</div>
          <div></div>
          <div className="bg-white px-2 py-1 rounded border text-xs">←</div>
          <div className="bg-white px-2 py-1 rounded border text-xs">↓</div>
          <div className="bg-white px-2 py-1 rounded border text-xs">→</div>
        </div>
        <p>或使用 WASD 键控制</p>
      </div>
    </div>
  );
};