import React, { useState } from 'react';
import { Plus, Target, Loader2 } from 'lucide-react';
import { GameType, Player } from '../types';
import { GAME_TYPES, PLAYERS } from '../utils/gameUtils';
import { PlayerAvatar } from './PlayerAvatar';

interface GameFormProps {
  onAddGame: (game: Omit<import('../types').Game, 'id' | 'date'>) => Promise<void>;
}

export function GameForm({ onAddGame }: GameFormProps) {
  const [gameType, setGameType] = useState<GameType>('301');
  const [winner, setWinner] = useState<Player>('Andrea Ciocca');
  const [handTurn, setHandTurn] = useState<string>('');
  const [shotType, setShotType] = useState<'D' | 'T' | 'LOW' | 'SHANGHAI'>('D');
  const [shotNumber, setShotNumber] = useState<string>('20');
  const [customScore, setCustomScore] = useState<string>('');
  const [game21Score, setGame21Score] = useState<string>('');
  const [highScore, setHighScore] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    
    let finishingShot = '';
    let gameHighScore: number | undefined;

    // Handle different game types
    if (gameType === 'High Score') {
      finishingShot = 'High Score Game';
      gameHighScore = parseInt(highScore);
    } else if (gameType === 'Game 21') {
      finishingShot = `Punteggio: ${game21Score}`;
    } else if (gameType === 'Shanghai') {
      if (shotType === 'LOW') {
        finishingShot = `Punteggio finale: ${customScore}`;
      } else {
        finishingShot = 'Shanghai';
      }
    } else {
      // Standard games (301, 501, Non ti arrabbiare)
      if (shotType === 'LOW') {
        finishingShot = `Punteggio più basso: ${customScore}`;
      } else if (shotType === 'SHANGHAI') {
        finishingShot = 'Shanghai';
      } else {
        finishingShot = shotNumber === 'BULL' ? 
          `${shotType}BULL` : 
          `${shotType}${shotNumber}`;
      }
    }
    
    try {
      await onAddGame({
        gameType,
        winner,
        finishingShot,
        handTurn: handTurn ? parseInt(handTurn) : undefined,
        highScore: gameHighScore,
      });

      // Reset form to defaults only on success
      setHandTurn('');
      setShotType('D');
      setShotNumber('20');
      setCustomScore('');
      setHighScore('');
      setGame21Score('');
    } catch (error) {
      // Error handling is done in the parent component
    } finally {
      setIsSubmitting(false);
    }
  };

  const shotNumbers = [
    ...Array.from({ length: 20 }, (_, i) => (i + 1).toString()),
    'BULL'
  ];

  const handTurnOptions = Array.from({ length: 19 }, (_, i) => i + 2);

  const isNumberFieldDisabled = shotType === 'SHANGHAI' || shotType === 'LOW';
  const isFinishingShotSectionVisible = gameType !== 'High Score' && gameType !== 'Game 21';
  const isShanghaiGame = gameType === 'Shanghai';

  // Get available shot types based on game type
  const getAvailableShotTypes = () => {
    if (isShanghaiGame) {
      return [
        { value: 'SHANGHAI', label: 'Shanghai' },
        { value: 'LOW', label: 'Punteggio finale' }
      ];
    }
    
    return [
      { value: 'D', label: 'Doppio (D)' },
      { value: 'T', label: 'Triplo (T)' },
      { value: 'LOW', label: 'Punteggio più basso' },
      { value: 'SHANGHAI', label: 'Shanghai' }
    ];
  };

  const getFinishingShotPreview = () => {
    if (gameType === 'High Score') {
      return `High Score: ${highScore || '?'}`;
    }
    
    if (gameType === 'Game 21') {
      return `Punteggio: ${game21Score || '?'}`;
    }
    
    if (isShanghaiGame) {
      if (shotType === 'LOW') {
        return `Punteggio finale: ${customScore || '?'}`;
      }
      return 'Shanghai';
    }
    
    if (shotType === 'LOW') {
      return `Punteggio più basso: ${customScore || '?'}`;
    }
    
    if (shotType === 'SHANGHAI') {
      return 'Shanghai';
    }
    
    return shotNumber === 'BULL' ? `${shotType}BULL` : `${shotType}${shotNumber}`;
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 mb-8 border-2 border-red-200 relative overflow-hidden">
      {/* Decorative dart pattern */}
      <div className="absolute top-4 right-4 text-6xl opacity-15 text-red-300">🎯</div>
      <div className="absolute bottom-4 left-4 text-4xl opacity-15 text-green-300">🏹</div>
      
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="bg-gradient-to-r from-red-400 to-green-400 p-3 rounded-xl shadow-md border border-red-200">
          <Target className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800">🎯 Nuova Partita</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="gameType" className="block text-sm font-semibold text-gray-700 mb-2">
              🎮 Tipo di Gioco
            </label>
            <select
              id="gameType"
              value={gameType}
              onChange={(e) => {
                setGameType(e.target.value as GameType);
                // Reset form fields when game type changes
                setShotType('D');
                setShotNumber('20');
                setCustomScore('');
                setHighScore('');
                setGame21Score('');
              }}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-red-300 focus:border-red-300 transition-all duration-200 bg-gray-50 text-gray-800 hover:bg-gray-100 shadow-sm"
            >
              {GAME_TYPES.map((type) => (
                <option key={type} value={type} className="bg-white">
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="winner" className="block text-sm font-semibold text-gray-700 mb-2">
              🏆 Vincitore
            </label>
            <select
              id="winner"
              value={winner}
              onChange={(e) => setWinner(e.target.value as Player)}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-green-300 focus:border-green-300 transition-all duration-200 bg-gray-50 text-gray-800 hover:bg-gray-100 shadow-sm"
            >
              {PLAYERS.map((player) => (
                <option key={player} value={player} className="bg-white">
                  {player}
                </option>
              ))}
            </select>
          </div>
        </div>

        {gameType !== 'Game 21' && (
          <div>
          <label htmlFor="handTurn" className="block text-sm font-semibold text-gray-700 mb-2">
            🎲 Mano / Turno
          </label>
          <select
            id="handTurn"
            value={handTurn}
            onChange={(e) => setHandTurn(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-blue-300 focus:border-blue-300 transition-all duration-200 bg-gray-50 text-gray-800 hover:bg-gray-100 shadow-sm"
          >
            <option value="" className="bg-white">Seleziona mano/turno (opzionale)</option>
            {handTurnOptions.map((turn) => (
              <option key={turn} value={turn.toString()} className="bg-white">
                {turn}
              </option>
            ))}
          </select>
        </div>
        )}

        {gameType === 'High Score' && (
          <div>
            <label htmlFor="highScore" className="block text-sm font-semibold text-gray-700 mb-2">
              🎯 Punteggio Totale
            </label>
            <input
              type="number"
              id="highScore"
              value={highScore}
              onChange={(e) => setHighScore(e.target.value)}
              placeholder="Inserisci punteggio ottenuto"
              min="0"
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-purple-300 focus:border-purple-300 transition-all duration-200 bg-gray-50 text-gray-800 hover:bg-gray-100 shadow-sm"
              required={gameType === 'High Score'}
            />
          </div>
        )}

        {gameType === 'Game 21' && (
          <div>
            <label htmlFor="game21Score" className="block text-sm font-semibold text-gray-700 mb-2">
              🎯 Punteggio (1-21)
            </label>
            <input
              type="number"
              id="game21Score"
              value={game21Score}
              onChange={(e) => setGame21Score(e.target.value)}
              placeholder="Inserisci punteggio da 1 a 21"
              min="1"
              max="21"
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-green-300 focus:border-green-300 transition-all duration-200 bg-gray-50 text-gray-800 hover:bg-gray-100 shadow-sm"
              required={gameType === 'Game 21'}
            />
          </div>
        )}

        {isFinishingShotSectionVisible && (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              🎯 {isShanghaiGame ? 'Tipo di Chiusura' : 'Colpo Finale'}
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="shotType" className="block text-xs text-gray-500 mb-1">
                  {isShanghaiGame ? 'Tipo di chiusura' : 'Tipo di colpo'}
                </label>
                <select
                  id="shotType"
                  value={shotType}
                  onChange={(e) => setShotType(e.target.value as 'D' | 'T' | 'LOW' | 'SHANGHAI')}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-yellow-300 focus:border-yellow-300 transition-all duration-200 bg-gray-50 text-gray-800 hover:bg-gray-100 shadow-sm"
                >
                  {getAvailableShotTypes().map((option) => (
                    <option key={option.value} value={option.value} className="bg-white">
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {shotType === 'LOW' ? (
                <div>
                  <label htmlFor="customScore" className="block text-xs text-gray-500 mb-1">
                    {isShanghaiGame ? 'Punteggio finale' : 'Punteggio raggiunto'}
                  </label>
                  <input
                    type="number"
                    id="customScore"
                    value={customScore}
                    onChange={(e) => setCustomScore(e.target.value)}
                    placeholder="Es. 15"
                    min="0"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-yellow-300 focus:border-yellow-300 transition-all duration-200 bg-gray-50 text-gray-800 hover:bg-gray-100 shadow-sm"
                    required={shotType === 'LOW'}
                  />
                </div>
              ) : (
                <div>
                  <label htmlFor="shotNumber" className="block text-xs text-gray-500 mb-1">
                    Numero
                  </label>
                  <select
                    id="shotNumber"
                    value={shotNumber}
                    onChange={(e) => setShotNumber(e.target.value)}
                    disabled={isNumberFieldDisabled}
                    className={`w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-yellow-300 focus:border-yellow-300 transition-all duration-200 text-gray-800 shadow-sm ${
                      isNumberFieldDisabled 
                        ? 'bg-gray-200 cursor-not-allowed' 
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    {shotNumbers.map((number) => (
                      <option key={number} value={number} className="bg-white">
                        {number}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
            
            <div className="mt-3 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border-2 border-yellow-200 shadow-sm">
              <p className="text-sm text-gray-700 font-medium">
                🎯 {isShanghaiGame ? 'Chiusura selezionata' : 'Colpo selezionato'}: {' '}
                <span className="font-mono font-bold text-red-600 text-lg bg-white px-2 py-1 rounded border border-red-200">
                  {getFinishingShotPreview()}
                </span>
              </p>
            </div>
          </div>
        )}

        {(gameType === 'High Score' || gameType === 'Game 21') && (
          <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200 shadow-sm">
            <p className="text-sm text-gray-700 font-medium">
              📊 {gameType === 'Game 21' ? 'Punteggio Game 21' : 'Punteggio selezionato'}: {' '}
              <span className="font-mono font-bold text-purple-600 text-lg bg-white px-2 py-1 rounded border border-purple-200">
                {getFinishingShotPreview()}
              </span>
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full font-bold py-4 rounded-xl transition-all duration-300 focus:ring-4 focus:ring-red-200 shadow-lg flex items-center justify-center gap-3 border border-red-300 ${
            isSubmitting 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-red-400 via-red-500 to-green-400 hover:from-red-500 hover:via-red-600 hover:to-green-500 text-white transform hover:scale-[1.02]'
          }`}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin" />
              Salvando...
            </>
          ) : (
            <>
              <Plus className="w-6 h-6" />
              🎯 Salva Partita
            </>
          )}
        </button>
      </form>
    </div>
  );
}