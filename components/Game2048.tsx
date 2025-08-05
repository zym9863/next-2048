'use client';

import React from 'react';
import { useGame2048 } from '../hooks/useGame2048';
import { GameBoard } from './GameBoard';
import { GameScore } from './GameScore';

export const Game2048: React.FC = () => {
  const { gameState, move, restart } = useGame2048();

  return (
    <div className="min-h-screen modern-gradient flex items-center justify-center p-4 relative overflow-hidden">
      {/* 背景装饰元素 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-400/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-400/10 rounded-full blur-2xl"></div>
      </div>

      {/* 主游戏区域 */}
      <div className="glass-effect rounded-3xl shadow-luxury p-8 max-w-lg w-full relative z-10">
        {/* 分数和控制区域 */}
        <GameScore
          score={gameState.score}
          bestScore={gameState.bestScore}
          onRestart={restart}
        />
        
        {/* 游戏棋盘 */}
        <div className="flex justify-center mb-6">
          <GameBoard
            tiles={gameState.tiles}
            onMove={move}
          />
        </div>
        
        {/* 游戏获胜提示 */}
        {gameState.gameWon && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-300">
            <div className="glass-effect p-10 rounded-3xl shadow-luxury text-center max-w-sm w-full mx-4 relative overflow-hidden">
              {/* 获胜装饰 */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-3xl"></div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full animate-ping"></div>
              
              <div className="relative z-10">
                <div className="text-6xl mb-4 animate-bounce">🎉</div>
                <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600 mb-4">
                  恭喜！
                </h2>
                <p className="text-lg text-gray-700 mb-6 font-medium">你成功达到了 2048！</p>
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={restart}
                    className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-3 px-6 rounded-2xl transition-all duration-300 interactive-hover"
                  >
                    重新开始
                  </button>
                  <button
                    onClick={() => {
                      // 继续游戏，清除获胜状态
                      gameState.gameWon = false;
                    }}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-2xl transition-all duration-300 interactive-hover"
                  >
                    继续挑战
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* 游戏结束提示 */}
        {gameState.gameOver && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-300">
            <div className="glass-effect p-10 rounded-3xl shadow-luxury text-center max-w-sm w-full mx-4 relative overflow-hidden">
              {/* 失败装饰 */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-400/20 to-orange-400/20 rounded-3xl"></div>
              
              <div className="relative z-10">
                <div className="text-6xl mb-4">😔</div>
                <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-600 mb-4">
                  游戏结束
                </h2>
                <p className="text-lg text-gray-700 mb-2 font-medium">没有更多可移动的空间了</p>
                <div className="bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl p-4 mb-6">
                  <p className="text-sm text-gray-600 mb-1">最终分数</p>
                  <p className="text-3xl font-bold text-gray-800">{gameState.score.toLocaleString()}</p>
                </div>
                <button
                  onClick={restart}
                  className="bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white font-bold py-3 px-8 rounded-2xl transition-all duration-300 interactive-hover"
                >
                  再试一次
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};