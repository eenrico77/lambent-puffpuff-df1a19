import React, { useState } from 'react';
import { Trash2, Clock, Trophy, Target, ChevronDown, ChevronUp } from 'lucide-react';
import { Game } from '../types';
import { formatDate } from '../utils/gameUtils';
import { PlayerAvatar } from './PlayerAvatar';

interface GameHistoryProps {
  games: Game[];
  onDeleteGame: (gameId: string) => void;
}

export function GameHistory({ games, onDeleteGame }: GameHistoryProps) {
  const [showCount, setShowCount] = useState(4);
  
  const displayedGames = games.slice(0, showCount);
  const hasMoreGames = games.length > showCount;

  const loadMore = () => {
    setShowCount(prev => Math.min(prev + 4, games.length));
  };

  const showLess = () => {
    setShowCount(4);
  };

  if (games.length === 0) {
    return (
      <div className="bg-white rounded-3xl shadow-lg p-8 mb-8 border-2 border-green-200 relative overflow-hidden">
        <div className="absolute top-4 right-4 text-6xl opacity-15 text-green-300">📊</div>
        <div className="text-center relative z-10">
          <div className="bg-gradient-to-r from-green-400 to-blue-400 p-6 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center border-2 border-green-200 shadow-md">
            <Clock className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-2">📋 Nessuna partita ancora</h3>
          <p className="text-gray-600">Inizia a registrare le tue partite di freccette! 🎯</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 mb-8 border-2 border-green-200 relative overflow-hidden">
      <div className="absolute top-4 right-4 text-6xl opacity-15 text-green-300">📊</div>
      <div className="absolute bottom-4 left-4 text-4xl opacity-15 text-blue-300">🏹</div>
      
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="bg-gradient-to-r from-green-400 to-blue-400 p-3 rounded-xl shadow-md border border-green-200">
          <Clock className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800">📊 Storico Partite</h2>
        <span className="bg-gradient-to-r from-red-400 to-green-400 text-white text-sm font-bold px-4 py-2 rounded-full border border-red-200 shadow-md">
          {games.length} partite 🎯
        </span>
      </div>

      {/* Compact game cards */}
      <div className="space-y-4 relative z-10">
        {displayedGames.map((game, index) => (
          <div key={game.id} className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-5 border-2 border-gray-200 shadow-md relative overflow-hidden hover:shadow-lg transition-all duration-200">
            <div className="absolute top-2 right-2 text-3xl opacity-20 text-red-300">🎯</div>
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
              {/* Left section - Game info */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <PlayerAvatar player={game.winner} size="md" showName />
                  </div>
                  <span className="bg-gradient-to-r from-red-400 to-green-400 text-white text-sm font-bold px-3 py-1 rounded-lg border border-red-200 shadow-sm">
                    {game.gameType}
                  </span>
                  {game.handTurn && (
                    <span className="bg-blue-100 text-blue-800 text-sm font-bold px-2 py-1 rounded">
                      Mano {game.handTurn}
                    </span>
                  )}
                </div>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                  <span>📅 {formatDate(game.date)}</span>
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-green-500" />
                    <span className="bg-gradient-to-r from-yellow-200 to-orange-200 text-gray-800 font-mono font-bold px-2 py-1 rounded text-xs border border-yellow-300 shadow-sm">
                      {game.finishingShot}
                    </span>
                  </div>
                  {game.highScore && (
                    <span className="bg-purple-100 text-purple-800 font-bold px-2 py-1 rounded text-xs">
                      📊 {game.highScore}
                    </span>
                  )}
                </div>
              </div>

              {/* Right section - Actions */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onDeleteGame(game.id)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50 p-3 rounded-lg transition-all duration-200 border border-red-200 hover:border-red-300 shadow-sm"
                  title="Elimina partita"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load more/less buttons */}
      {(hasMoreGames || showCount > 4) && (
        <div className="mt-6 flex justify-center gap-3 relative z-10">
          {hasMoreGames && (
            <button
              onClick={loadMore}
              className="bg-gradient-to-r from-blue-400 to-green-400 hover:from-blue-500 hover:to-green-500 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] focus:ring-4 focus:ring-blue-200 shadow-lg flex items-center justify-center gap-2 border border-blue-300"
            >
              <ChevronDown className="w-5 h-5" />
              Mostra altri ({Math.min(4, games.length - showCount)})
            </button>
          )}
          
          {showCount > 4 && (
            <button
              onClick={showLess}
              className="bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] focus:ring-4 focus:ring-gray-200 shadow-lg flex items-center justify-center gap-2 border border-gray-300"
            >
              <ChevronUp className="w-5 h-5" />
              Mostra meno
            </button>
          )}
        </div>
      )}
    </div>
  );
}