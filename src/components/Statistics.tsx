import React, { useState } from 'react';
import { BarChart3, Trophy, Target, TrendingUp, Users, GamepadIcon, ChevronDown, ChevronUp } from 'lucide-react';
import { PlayerStats } from '../types';
import { GAME_TYPES } from '../utils/gameUtils';
import { PlayerAvatar } from './PlayerAvatar';

interface StatisticsProps {
  playerStats: PlayerStats[];
}

export function Statistics({ playerStats }: StatisticsProps) {
  const [showDetailedStats, setShowDetailedStats] = useState(false);
  
  const hasData = playerStats.some(stat => stat.totalWins > 0);

  if (!hasData) {
    return (
      <div className="bg-white rounded-3xl shadow-lg p-8 border-2 border-yellow-200 relative overflow-hidden">
        <div className="absolute top-4 right-4 text-6xl opacity-15 text-yellow-300">📈</div>
        <div className="text-center relative z-10">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-400 p-6 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center border-2 border-yellow-200 shadow-md">
            <BarChart3 className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-2">📊 Nessuna statistica disponibile</h3>
          <p className="text-gray-600">Le statistiche appariranno dopo aver registrato alcune partite. 🎯</p>
        </div>
      </div>
    );
  }

  const topPlayers = playerStats.filter(stat => stat.totalWins > 0).slice(0, 3);
  const maxWins = Math.max(...playerStats.map(stat => stat.totalWins));
  
  // Calculate total games and game type statistics
  const totalGames = playerStats.reduce((sum, stat) => sum + stat.totalWins, 0);
  const gameTypeStats = GAME_TYPES.reduce((acc, gameType) => {
    acc[gameType] = playerStats.reduce((sum, stat) => sum + stat.winsByGameType[gameType], 0);
    return acc;
  }, {} as Record<string, number>);

  // Get players with games played
  const activePlayers = playerStats.filter(stat => stat.totalWins > 0);

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 border-2 border-yellow-200 relative overflow-hidden">
      <div className="absolute top-4 right-4 text-6xl opacity-15 text-yellow-300">📈</div>
      <div className="absolute bottom-4 left-4 text-4xl opacity-15 text-orange-300">🏆</div>
      
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 p-3 rounded-xl shadow-md border border-yellow-200">
          <BarChart3 className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800">📊 Statistiche</h2>
      </div>

      {/* Overview Statistics */}
      <div className="mb-8 relative z-10">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-blue-500" />
          📈 Panoramica Generale
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-4 border-2 border-blue-200 shadow-md text-center">
            <div className="text-3xl font-bold text-blue-600 mb-1">{totalGames}</div>
            <div className="text-sm text-gray-600 font-medium">Partite Totali</div>
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4 border-2 border-green-200 shadow-md text-center">
            <div className="text-3xl font-bold text-green-600 mb-1">{activePlayers.length}</div>
            <div className="text-sm text-gray-600 font-medium">Giocatori Attivi</div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-4 border-2 border-purple-200 shadow-md text-center">
            <div className="text-3xl font-bold text-purple-600 mb-1">{GAME_TYPES.length}</div>
            <div className="text-sm text-gray-600 font-medium">Tipi di Gioco</div>
          </div>
          
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-4 border-2 border-orange-200 shadow-md text-center">
            <div className="text-3xl font-bold text-orange-600 mb-1">{Math.round(totalGames / activePlayers.length)}</div>
            <div className="text-sm text-gray-600 font-medium">Media per Giocatore</div>
          </div>
        </div>

        {/* Game Types Statistics */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-6 border-2 border-gray-200 shadow-md">
          <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <GamepadIcon className="w-5 h-5 text-indigo-500" />
            🎮 Partite per Tipo di Gioco
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {GAME_TYPES.map((gameType) => (
              <div key={gameType} className="bg-white rounded-xl p-4 border border-gray-300 shadow-sm text-center">
                <div className="text-2xl font-bold text-indigo-600 mb-1">
                  {gameTypeStats[gameType]}
                </div>
                <div className="text-xs text-gray-600 font-medium">
                  {gameType}
                </div>
                <div className="mt-2">
                  <div className="bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-indigo-400 h-2 rounded-full transition-all duration-700"
                      style={{ width: `${totalGames > 0 ? (gameTypeStats[gameType] / totalGames) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top 3 Players */}
      <div className="mb-8 relative z-10">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Trophy className="w-6 h-6 text-yellow-500" />
          🏆 Podio
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topPlayers.map((stat, index) => (
            <div
              key={stat.player}
              className={`p-6 rounded-2xl border-2 shadow-lg relative overflow-hidden ${
                index === 0
                  ? 'border-yellow-300 bg-gradient-to-br from-yellow-100 to-yellow-200'
                  : index === 1
                  ? 'border-gray-300 bg-gradient-to-br from-gray-100 to-gray-200'
                  : 'border-orange-300 bg-gradient-to-br from-orange-100 to-orange-200'
              }`}
            >
              <div className="absolute top-2 right-2 text-4xl opacity-30">
                {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
              </div>
              
              <div className="flex items-center justify-between mb-3 relative z-10">
                <span className="text-sm font-bold text-gray-700">
                  {index === 0 ? '🥇 1° Posto' : index === 1 ? '🥈 2° Posto' : '🥉 3° Posto'}
                </span>
                <span className="text-3xl font-bold text-gray-800">{stat.totalWins}</span>
              </div>
              <p className="font-bold text-gray-800 text-sm mb-3 relative z-10">{stat.player}</p>
              
              {/* Mini game type breakdown */}
              <div className="grid grid-cols-3 gap-1 mb-3 relative z-10">
                {Object.entries(stat.winsByGameType).slice(0, 3).map(([gameType, wins]) => (
                  wins > 0 && (
                    <div key={gameType} className="bg-white bg-opacity-60 rounded px-2 py-1 text-center">
                      <div className="text-xs font-bold text-gray-800">{wins}</div>
                      <div className="text-xs text-gray-600">{gameType.slice(0, 3)}</div>
                    </div>
                  )
                ))}
              </div>
              
              <div className="mt-3 relative z-10">
                <div
                  className={`rounded-full h-3 ${
                    index === 0
                      ? 'bg-yellow-200'
                      : index === 1
                      ? 'bg-gray-200'
                      : 'bg-orange-200'
                  }`}
                >
                  <div
                    className={`h-3 rounded-full transition-all duration-700 ${
                      index === 0
                        ? 'bg-yellow-400'
                        : index === 1
                        ? 'bg-gray-400'
                        : 'bg-orange-400'
                    }`}
                    style={{ width: `${(stat.totalWins / maxWins) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Statistics Toggle */}
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Users className="w-6 h-6 text-green-500" />
            👥 Statistiche Dettagliate per Giocatore
          </h3>
          <button
            onClick={() => setShowDetailedStats(!showDetailedStats)}
            className="bg-gradient-to-r from-blue-400 to-green-400 hover:from-blue-500 hover:to-green-500 text-white font-bold py-2 px-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] focus:ring-4 focus:ring-blue-200 shadow-lg flex items-center justify-center gap-2 border border-blue-300"
          >
            {showDetailedStats ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Nascondi
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                Mostra dettagli
              </>
            )}
          </button>
        </div>

        {showDetailedStats && (
          <div className="space-y-4">
            {activePlayers.map((stat) => (
              <div key={stat.player} className="bg-gray-50 rounded-2xl p-6 border-2 border-gray-200 shadow-md relative overflow-hidden">
                <div className="absolute top-2 right-2 text-3xl opacity-20 text-red-300">🎯</div>
                
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4 relative z-10">
                  <div className="flex items-center gap-3 mb-2 lg:mb-0">
                    <PlayerAvatar player={stat.player} size="lg" />
                    <h4 className="font-bold text-gray-800 text-lg">{stat.player}</h4>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <span className="bg-gradient-to-r from-red-400 to-green-400 text-white px-4 py-2 rounded-full font-bold border border-red-200 shadow-sm">
                      🏆 {stat.totalWins} vittorie
                    </span>
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-green-500" />
                      <span className="text-gray-700">
                        Colpo preferito: {' '}
                        <span className="font-mono font-bold text-red-600 bg-white px-2 py-1 rounded border border-red-200">
                          {stat.favoriteFinishingShots[0]?.shot || 'N/A'}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Game type breakdown */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-sm mb-4 relative z-10">
                  {GAME_TYPES.map((gameType) => (
                    <div
                      key={gameType}
                      className="bg-gradient-to-r from-blue-100 to-green-100 rounded-xl px-3 py-2 text-center border border-blue-200 shadow-sm"
                    >
                      <div className="font-bold text-gray-800 text-lg">{stat.winsByGameType[gameType]}</div>
                      <div className="text-gray-600 text-xs">{gameType}</div>
                    </div>
                  ))}
                </div>

                {/* Top finishing shots */}
                {stat.favoriteFinishingShots.length > 1 && (
                  <div className="pt-4 border-t border-gray-300 relative z-10">
                    <p className="text-sm text-gray-600 mb-3 font-medium">🎯 Colpi di chiusura più usati:</p>
                    <div className="flex flex-wrap gap-2">
                      {stat.favoriteFinishingShots.slice(0, 5).map((shot, index) => (
                        <span
                          key={`${shot.shot}-${index}`}
                          className="bg-gradient-to-r from-yellow-200 to-orange-200 text-gray-800 text-sm font-mono font-bold px-3 py-1 rounded-lg border border-yellow-300 shadow-sm"
                        >
                          {shot.shot} ({shot.count})
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}