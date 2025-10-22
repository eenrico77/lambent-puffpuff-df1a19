import { Game, Player, PlayerStats, GameType, Records } from '../types';

export const GAME_TYPES: GameType[] = ['301', '501', 'Non ti arrabbiare', 'Shanghai', 'High Score', 'Game 21'];

export const PLAYERS: Player[] = [
  'Andrea Ciocca',
  'Enrico Gnocato',
  'Chiara Miatto',
  'Alessandra Zampieri',
  'Elisa Valentini',
  'Pietrangelo Ardis',
  'Geremia Vinattieri',
  'Daniele Lessio',
  'Mattia Lo Curto',
  'Andrea Gamba',
];

export function calculatePlayerStats(games: Game[]): PlayerStats[] {
  const statsMap = new Map<Player, PlayerStats>();

  // Initialize stats for all players
  PLAYERS.forEach(player => {
    statsMap.set(player, {
      player,
      totalWins: 0,
      favoriteFinishingShots: [],
      winsByGameType: {
        '301': 0,
        '501': 0,
        'Non ti arrabbiare': 0,
        'Shanghai': 0,
        'High Score': 0,
      },
      recentWins: 0,
      bestHandTurn: undefined,
      highestScore: undefined,
    });
  });

  // Calculate recent wins (last 20 games)
  const recentGames = games.slice(0, 20);
  recentGames.forEach(game => {
    const stats = statsMap.get(game.winner)!;
    stats.recentWins++;
  });

  // Process all games
  games.forEach(game => {
    const stats = statsMap.get(game.winner)!;
    stats.totalWins++;
    stats.winsByGameType[game.gameType]++;

    // Track best hand/turn
    if (game.handTurn && (!stats.bestHandTurn || game.handTurn < stats.bestHandTurn)) {
      stats.bestHandTurn = game.handTurn;
    }

    // Track highest score
    if (game.highScore && (!stats.highestScore || game.highScore > stats.highestScore)) {
      stats.highestScore = game.highScore;
    }
  });

  // Calculate favorite finishing shots
  games.forEach(game => {
    const stats = statsMap.get(game.winner)!;
    const existingShot = stats.favoriteFinishingShots.find(s => s.shot === game.finishingShot);
    
    if (existingShot) {
      existingShot.count++;
    } else {
      stats.favoriteFinishingShots.push({
        shot: game.finishingShot,
        count: 1,
      });
    }
  });

  // Sort favorite shots by count
  statsMap.forEach(stats => {
    stats.favoriteFinishingShots.sort((a, b) => b.count - a.count);
  });

  return Array.from(statsMap.values()).sort((a, b) => b.totalWins - a.totalWins);
}

export function calculateRecords(games: Game[]): Records {
  let highestScore: Records['highestScore'] = null;
  let fewestHands: Records['fewestHands'] = null;
  let mostVictorious: Records['mostVictorious'] = null;
  let mostUsedShot: Records['mostUsedShot'] = null;

  // Find highest score
  games.forEach(game => {
    if (game.highScore && (!highestScore || game.highScore > highestScore.score)) {
      highestScore = {
        score: game.highScore,
        player: game.winner,
        date: game.date,
      };
    }
  });

  // Find fewest hands
  games.forEach(game => {
    if (game.handTurn && (!fewestHands || game.handTurn < fewestHands.hands)) {
      fewestHands = {
        hands: game.handTurn,
        player: game.winner,
        date: game.date,
        gameType: game.gameType,
      };
    }
  });

  // Find most victorious player
  const playerWins = new Map<Player, number>();
  games.forEach(game => {
    playerWins.set(game.winner, (playerWins.get(game.winner) || 0) + 1);
  });

  let maxWins = 0;
  playerWins.forEach((wins, player) => {
    if (wins > maxWins) {
      maxWins = wins;
      mostVictorious = { player, wins };
    }
  });

  // Find most used shot
  const shotCounts = new Map<string, number>();
  games.forEach(game => {
    shotCounts.set(game.finishingShot, (shotCounts.get(game.finishingShot) || 0) + 1);
  });

  let maxShotCount = 0;
  shotCounts.forEach((count, shot) => {
    if (count > maxShotCount) {
      maxShotCount = count;
      mostUsedShot = { shot, count };
    }
  });

  return {
    highestScore,
    fewestHands,
    mostVictorious,
    mostUsedShot,
  };
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('it-IT', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}