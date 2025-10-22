import React, { useState } from 'react';
import { Trophy, Medal, ChevronDown, ChevronUp } from 'lucide-react';
import { PlayerStats } from '../types';
import { PlayerAvatar } from './PlayerAvatar';

interface RecentWinnersProps {
  playerStats: PlayerStats[];
}

export function RecentWinners({ playerStats }: RecentWinnersProps) {
  const [showAll, setShowAll] = useState(false);
  
  const recentWinners = playerStats
    .filter(stat => stat.recentWins > 0)
    .sort((a, b) => b.recentWins - a.recentWins);
  
  const displayedWinners = showAll ? recentWinners : recentWinners.slice(0, 5);

  if (recentWinners.length === 0) {
    return (
      <div className="bg-white rounded-3xl shadow-lg p-8 mb-8 border-2 border-purple-200 relative overflow-hidden">
        <div className="absolute top-4 right-4 text-6xl opacity-15 text-purple-300">🏆</div>
        <div className="text-center relative z-10">
          <div className="bg-gradient-to-r from-purple-400 to-pink-400 p-6 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center border-2 border-purple-200 shadow-md">
            <Trophy className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-2">🏆 Nessun vincitore recente</h3>
          <p className="text-gray-600">I vincitori delle ultime partite appariranno qui! 🎯</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 mb-8 border-2 border-purple-200 relative overflow-hidden">
      <div className="absolute top-4 right-4 text-6xl opacity-15 text-purple-300">🏆</div>
      <div className="absolute bottom-4 left-4 text-4xl opacity-15 text-pink-300">🥇</div>
      
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="bg-gradient-to-r from-purple-400 to-pink-400 p-3 rounded-xl shadow-md border border-purple-200">
          <Trophy className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800">🏆 Vincitori Recenti</h2>
        <span className="bg-gradient-to-r from-purple-400 to-pink-400 text-white text-sm font-bold px-4 py-2 rounded-full border border-purple-200 shadow-md">
          Ultime 20 partite
        </span>
      </div>

      <div className="space-y-4 relative z-10">
        {displayedWinners.map((stat, index) => (
          <div
            key={stat.player}
            className={`p-6 rounded-2xl border-2 shadow-md relative overflow-hidden transition-all duration-200 hover:shadow-lg ${
              index === 0
                ? 'border-yellow-300 bg-gradient-to-br from-yellow-50 to-yellow-100'
                : index === 1
                ? 'border-gray-300 bg-gradient-to-br from-gray-50 to-gray-100'
                : index === 2
                ? 'border-orange-300 bg-gradient-to-br from-orange-50 to-orange-100'
                : 'border-purple-200 bg-gradient-to-br from-purple-50 to-purple-100'
            }`}
          >
            <div className="absolute top-2 right-2 text-4xl opacity-30">
              {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏆'}
            </div>
            
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-4">
                <PlayerAvatar player={stat.player} size="lg" />
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">{stat.player}</h3>
                  <p className="text-sm text-gray-600">
                    {index + 1}° posto - {stat.recentWins} vittorie recenti
                  </p>
                </div>
              </div>
              
              <div className="text-right">
                <div className={`mb-2 ${
                  index === 0
                    ? 'text-yellow-500'
                    : index === 1
                    ? 'text-gray-500'
                    : index === 2
                    ? 'text-orange-500'
                    : 'text-purple-500'
                }`}>
                  {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏆'}
                </div>
                <div className={`text-3xl font-bold ${
                  index === 0
                    ? 'text-yellow-600'
                    : index === 1
                    ? 'text-gray-600'
                    : index === 2
                    ? 'text-orange-600'
                    : 'text-purple-600'
                }`}>
                  {stat.recentWins}
                </div>
                <div className="text-xs text-gray-500">vittorie</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {recentWinners.length > 5 && (
        <div className="mt-6 text-center relative z-10">
          <button
            onClick={() => setShowAll(!showAll)}
            className="bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] focus:ring-4 focus:ring-purple-200 shadow-lg flex items-center justify-center gap-2 mx-auto border border-purple-300"
          >
            {showAll ? (
              <>
                <ChevronUp className="w-5 h-5" />
                Mostra meno
              </>
            ) : (
              <>
                <ChevronDown className="w-5 h-5" />
                Vedi tutti ({recentWinners.length - 5} altri)
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}