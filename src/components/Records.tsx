import React from 'react';
import { Award, Zap, Clock, Target } from 'lucide-react';
import { Records as RecordsType } from '../types';
import { formatDate } from '../utils/gameUtils';

interface RecordsProps {
  records: RecordsType;
}

export function Records({ records }: RecordsProps) {
  const hasAnyRecord = records.highestScore || records.fewestHands || records.mostVictorious || records.mostUsedShot;

  if (!hasAnyRecord) {
    return (
      <div className="bg-white rounded-3xl shadow-lg p-8 border-2 border-orange-200 relative overflow-hidden">
        <div className="absolute top-4 right-4 text-6xl opacity-15 text-orange-300">🏅</div>
        <div className="text-center relative z-10">
          <div className="bg-gradient-to-r from-orange-400 to-red-400 p-6 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center border-2 border-orange-200 shadow-md">
            <Award className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-2">🏅 Nessun record disponibile</h3>
          <p className="text-gray-600">I record appariranno dopo aver registrato più partite! 🎯</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 border-2 border-orange-200 relative overflow-hidden">
      <div className="absolute top-4 right-4 text-6xl opacity-15 text-orange-300">🏅</div>
      <div className="absolute bottom-4 left-4 text-4xl opacity-15 text-red-300">🎖️</div>
      
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="bg-gradient-to-r from-orange-400 to-red-400 p-3 rounded-xl shadow-md border border-orange-200">
          <Award className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800">🏅 Record</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        {/* Highest Score */}
        {records.highestScore && (
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border-2 border-purple-200 shadow-md relative overflow-hidden">
            <div className="absolute top-2 right-2 text-4xl opacity-30">🎯</div>
            <div className="flex items-center gap-3 mb-4 relative z-10">
              <div className="bg-purple-400 p-3 rounded-xl">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-800 text-lg">Punteggio più alto</h3>
            </div>
            <div className="relative z-10">
              <div className="text-4xl font-bold text-purple-600 mb-2">
                {records.highestScore.score}
              </div>
              <div className="text-gray-700 font-medium mb-1">
                🏆 {records.highestScore.player}
              </div>
              <div className="text-sm text-gray-500">
                📅 {formatDate(records.highestScore.date)}
              </div>
            </div>
          </div>
        )}

        {/* Fewest Hands */}
        {records.fewestHands && (
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border-2 border-green-200 shadow-md relative overflow-hidden">
            <div className="absolute top-2 right-2 text-4xl opacity-30">⚡</div>
            <div className="flex items-center gap-3 mb-4 relative z-10">
              <div className="bg-green-400 p-3 rounded-xl">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-800 text-lg">Meno mani/turni</h3>
            </div>
            <div className="relative z-10">
              <div className="text-4xl font-bold text-green-600 mb-2">
                {records.fewestHands.hands}
              </div>
              <div className="text-gray-700 font-medium mb-1">
                🏆 {records.fewestHands.player}
              </div>
              <div className="text-sm text-gray-500 mb-1">
                🎮 {records.fewestHands.gameType}
              </div>
              <div className="text-sm text-gray-500">
                📅 {formatDate(records.fewestHands.date)}
              </div>
            </div>
          </div>
        )}

        {/* Most Victorious */}
        {records.mostVictorious && (
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-6 border-2 border-yellow-200 shadow-md relative overflow-hidden">
            <div className="absolute top-2 right-2 text-4xl opacity-30">👑</div>
            <div className="flex items-center gap-3 mb-4 relative z-10">
              <div className="bg-yellow-400 p-3 rounded-xl">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-800 text-lg">Più vittorioso</h3>
            </div>
            <div className="relative z-10">
              <div className="text-4xl font-bold text-yellow-600 mb-2">
                {records.mostVictorious.wins}
              </div>
              <div className="text-gray-700 font-medium mb-1">
                🏆 {records.mostVictorious.player}
              </div>
              <div className="text-sm text-gray-500">
                vittorie totali
              </div>
            </div>
          </div>
        )}

        {/* Most Used Shot */}
        {records.mostUsedShot && (
          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 border-2 border-red-200 shadow-md relative overflow-hidden">
            <div className="absolute top-2 right-2 text-4xl opacity-30">🎯</div>
            <div className="flex items-center gap-3 mb-4 relative z-10">
              <div className="bg-red-400 p-3 rounded-xl">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-800 text-lg">Colpo più usato</h3>
            </div>
            <div className="relative z-10">
              <div className="text-2xl font-mono font-bold text-red-600 mb-2 bg-white px-3 py-2 rounded border border-red-200">
                {records.mostUsedShot.shot}
              </div>
              <div className="text-gray-700 font-medium">
                Usato {records.mostUsedShot.count} volte
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}