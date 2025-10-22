import React, { useState, useRef } from 'react';
import { Target, Loader2, AlertCircle, Wifi, WifiOff, Download, Upload } from 'lucide-react';
import { GameForm } from './components/GameForm';
import { GameHistory } from './components/GameHistory';
import { Statistics } from './components/Statistics';
import { RecentWinners } from './components/RecentWinners';
import { Records } from './components/Records';
import { Login } from './components/Login';
import { useGames } from './hooks/useGames';
import { useLocalStorage } from './hooks/useLocalStorage';
import { calculatePlayerStats, calculateRecords } from './utils/gameUtils';
import { Game } from './types';

function App() {
  const { games, loading, error, addGame, deleteGame } = useGames();
  const [isLoggedIn, setIsLoggedIn] = useLocalStorage<boolean>('dartsLoggedIn', false);

  const handleAddGame = async (gameData: Omit<Game, 'id' | 'date'>) => {
    try {
      await addGame(gameData);
    } catch (err) {
      // Error is already handled in the hook
    }
  };

  const handleDeleteGame = async (gameId: string) => {
    try {
      await deleteGame(gameId);
    } catch (err) {
      // Error is already handled in the hook
    }
  };

  const handleImportGames = async (games: Game[]) => {
    try {
      // Import games one by one to ensure proper handling
      for (const game of games) {
        await addGame({
          gameType: game.gameType,
          winner: game.winner,
          finishingShot: game.finishingShot,
          handTurn: game.handTurn,
          highScore: game.highScore,
        });
      }
    } catch (err) {
      throw err;
    }
  };
  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const playerStats = calculatePlayerStats(games);
  const records = calculateRecords(games);

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 relative overflow-hidden">
      {/* Dartboard pattern background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-32 h-32 rounded-full border-4 border-red-300">
          <div className="w-full h-full rounded-full border-3 border-green-300">
            <div className="w-full h-full rounded-full border-2 border-yellow-300">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-red-200 to-green-200"></div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-20 left-10 w-24 h-24 rounded-full border-3 border-red-200 opacity-60">
          <div className="w-full h-full rounded-full border-2 border-green-200">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-red-100 to-green-100"></div>
          </div>
        </div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 rounded-full border-2 border-yellow-200 opacity-40">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-yellow-100 to-orange-100"></div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 mb-4">
            <div className="bg-gradient-to-r from-red-400 to-green-400 p-4 rounded-full shadow-lg border-2 border-white relative">
              <Target className="w-10 h-10 text-white" />
              {/* Connection status indicator */}
              <div className="absolute -top-1 -right-1">
                {error ? (
                  <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center" title="Errore di connessione">
                    <WifiOff className="w-2 h-2 text-white" />
                  </div>
                ) : (
                  <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center" title="Connesso al database">
                    <Wifi className="w-2 h-2 text-white" />
                  </div>
                )}
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 drop-shadow-sm text-center md:text-left">
              Soft Darts Tracker
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Registra vittorie, colpi finali e scopri le tue statistiche! 
            <span className="text-green-600 font-medium">🌐 Dati condivisi in tempo reale</span>
          </p>
        </div>

        {/* Error banner */}
        {error && (
          <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 mb-6 flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0" />
            <div>
              <p className="text-red-800 font-medium">Problema di connessione</p>
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Loading indicator */}
        {loading && (
          <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 mb-6 text-center">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin mx-auto mb-3" />
            <p className="text-blue-800 font-medium">Caricamento partite...</p>
          </div>
        )}

        {/* Logout button */}
        <div className="flex justify-end mb-6">
          <button
            onClick={() => setIsLoggedIn(false)}
            className="bg-gray-500 hover:bg-gray-600 text-white font-medium px-4 py-2 rounded-lg transition-all duration-200 text-sm"
          >
            Logout
          </button>
        </div>

        {/* Game Form */}
        <GameForm onAddGame={handleAddGame} />

        {/* Recent Winners */}
        <RecentWinners playerStats={playerStats} />

        {/* Game History */}
        <GameHistory games={games} onDeleteGame={handleDeleteGame} />

        {/* Statistics */}
        <Statistics playerStats={playerStats} />

        {/* Records */}
        <Records records={records} />

        {/* Data Management - Small buttons at the bottom */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-8 border border-gray-200">
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            <ExportButton games={games} />
            <ImportButton onImportGames={handleImportGames} />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 py-6 border-t border-gray-300">
          <p className="text-gray-500 text-sm">
            Soft Darts Tracker - 🌐 Dati condivisi in tempo reale con il team (v1.1)
          </p>
        </div>
      </div>
    </div>
  );
}

// Small Export Button Component
function ExportButton({ games }: { games: Game[] }) {
  const exportToJSON = () => {
    if (games.length === 0) {
      alert('Nessuna partita da esportare!');
      return;
    }

    const dataToExport = {
      exportDate: new Date().toISOString(),
      totalGames: games.length,
      games: games,
      version: '1.0'
    };

    const jsonString = JSON.stringify(dataToExport, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `soft-darts-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={exportToJSON}
      disabled={games.length === 0}
      className={`flex items-center gap-1 px-3 py-1.5 rounded-md font-medium text-xs transition-all duration-200 ${
        games.length === 0
          ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
          : 'bg-blue-500 hover:bg-blue-600 text-white shadow-sm hover:shadow-md'
      }`}
    >
      <Download className="w-3 h-3" />
      Esporta ({games.length})
    </button>
  );
}

// Small Import Button Component
function ImportButton({ onImportGames }: { onImportGames: (games: Game[]) => Promise<void> }) {
  const [importing, setImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setImporting(true);

    try {
      const text = await file.text();
      const data = JSON.parse(text);

      if (!data.games || !Array.isArray(data.games)) {
        throw new Error('File non valido');
      }

      const validGames: Game[] = [];
      for (const game of data.games) {
        if (!game.id || !game.date || !game.gameType || !game.winner || !game.finishingShot) {
          continue;
        }
        validGames.push(game);
      }

      if (validGames.length === 0) {
        throw new Error('Nessuna partita valida trovata');
      }

      await onImportGames(validGames);
      alert(`${validGames.length} partite importate con successo!`);

    } catch (error) {
      alert(error instanceof Error ? error.message : 'Errore durante l\'importazione');
    } finally {
      setImporting(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileSelect}
        className="hidden"
      />
      <button
        onClick={() => fileInputRef.current?.click()}
        disabled={importing}
        className={`flex items-center gap-1 px-3 py-1.5 rounded-md font-medium text-xs transition-all duration-200 ${
          importing
            ? 'bg-gray-400 cursor-not-allowed text-white'
            : 'bg-green-500 hover:bg-green-600 text-white shadow-sm hover:shadow-md'
        }`}
      >
        {importing ? (
          <>
            <Loader2 className="w-3 h-3 animate-spin" />
            Importando...
          </>
        ) : (
          <>
            <Upload className="w-3 h-3" />
            Importa JSON
          </>
        )}
      </button>
    </>
  );
}
export default App;