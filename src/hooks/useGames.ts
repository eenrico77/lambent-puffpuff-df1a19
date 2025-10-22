import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Game } from '../types';

export function useGames() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch games from Supabase
  const fetchGames = async () => {
    try {
      setLoading(true);
      
      if (!supabase) {
        setError('Supabase non configurato');
        setLoading(false);
        return;
      }
      
      const { data, error } = await supabase
        .from('games')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Transform database format to app format
      const transformedGames: Game[] = data.map(game => ({
        id: game.id,
        date: game.created_at,
        gameType: game.game_type as any,
        winner: game.winner as any,
        finishingShot: game.finishing_shot,
        handTurn: game.hand_turn || undefined,
        highScore: game.high_score || undefined,
      }));

      setGames(transformedGames);
      setError(null);
    } catch (err) {
      console.error('Error fetching games:', err);
      setError('Errore nel caricamento delle partite');
    } finally {
      setLoading(false);
    }
  };

  // Add a new game
  const addGame = async (gameData: Omit<Game, 'id' | 'date'>) => {
    try {
      if (!supabase) {
        throw new Error('Supabase non configurato');
      }
      
      const { data, error } = await supabase
        .from('games')
        .insert({
          game_type: gameData.gameType,
          winner: gameData.winner,
          finishing_shot: gameData.finishingShot,
          hand_turn: gameData.handTurn || null,
          high_score: gameData.highScore || null,
        })
        .select()
        .single();

      if (error) throw error;

      // Transform and add to local state
      const newGame: Game = {
        id: data.id,
        date: data.created_at,
        gameType: data.game_type as any,
        winner: data.winner as any,
        finishingShot: data.finishing_shot,
        handTurn: data.hand_turn || undefined,
        highScore: data.high_score || undefined,
      };

      setGames(prevGames => [newGame, ...prevGames]);
      return newGame;
    } catch (err) {
      console.error('Error adding game:', err);
      setError('Errore nel salvare la partita');
      throw err;
    }
  };

  // Delete a game
  const deleteGame = async (gameId: string) => {
    try {
      if (!supabase) {
        throw new Error('Supabase non configurato');
      }
      
      const { error } = await supabase
        .from('games')
        .delete()
        .eq('id', gameId);

      if (error) throw error;

      setGames(prevGames => prevGames.filter(game => game.id !== gameId));
    } catch (err) {
      console.error('Error deleting game:', err);
      setError('Errore nell\'eliminare la partita');
      throw err;
    }
  };

  // Migrate local data to Supabase
  const migrateLocalData = async () => {
    try {
      if (!supabase) {
        return; // Skip migration if Supabase is not configured
      }
      
      const localData = localStorage.getItem('dartGames');
      if (!localData) return;

      const localGames: Game[] = JSON.parse(localData);
      if (localGames.length === 0) return;

      // Check if we already have data in Supabase
      const { data: existingGames } = await supabase
        .from('games')
        .select('id')
        .limit(1);

      if (existingGames && existingGames.length > 0) {
        // Data already exists, don't migrate
        return;
      }

      // Migrate local games to Supabase
      const gamesToInsert = localGames.map(game => ({
        id: game.id,
        created_at: game.date,
        game_type: game.gameType,
        winner: game.winner,
        finishing_shot: game.finishingShot,
        hand_turn: game.handTurn || null,
        high_score: game.highScore || null,
      }));

      const { error } = await supabase
        .from('games')
        .insert(gamesToInsert);

      if (error) throw error;

      // Clear local storage after successful migration
      localStorage.removeItem('dartGames');
      console.log('Local data migrated successfully');
    } catch (err) {
      console.error('Error migrating local data:', err);
    }
  };

  useEffect(() => {
    migrateLocalData().then(() => {
      fetchGames();
    });
  }, []);

  // Set up real-time subscription
  useEffect(() => {
    if (!supabase) {
      return; // Skip subscription if Supabase is not configured
    }
    
    const subscription = supabase
      .channel('games_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'games' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const newGame: Game = {
              id: payload.new.id,
              date: payload.new.created_at,
              gameType: payload.new.game_type as any,
              winner: payload.new.winner as any,
              finishingShot: payload.new.finishing_shot,
              handTurn: payload.new.hand_turn || undefined,
              highScore: payload.new.high_score || undefined,
            };
            setGames(prevGames => {
              // Avoid duplicates
              if (prevGames.some(game => game.id === newGame.id)) {
                return prevGames;
              }
              return [newGame, ...prevGames];
            });
          } else if (payload.eventType === 'DELETE') {
            setGames(prevGames => prevGames.filter(game => game.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return {
    games,
    loading,
    error,
    addGame,
    deleteGame,
    refetch: fetchGames,
  };
}