export interface Game {
  id: string;
  date: string;
  gameType: GameType;
  winner: Player;
  finishingShot: string;
  handTurn?: number; // New field for hand/turn
  highScore?: number; // For High Score games
}

export type GameType = '301' | '501' | 'Non ti arrabbiare' | 'Shanghai' | 'High Score' | 'Game 21';

export type Player = 
  | 'Andrea Ciocca'
  | 'Enrico Gnocato'
  | 'Chiara Miatto'
  | 'Alessandra Zampieri'
  | 'Elisa Valentini'
  | 'Pietrangelo Ardis'
  | 'Geremia Vinattieri'
  | 'Daniele Lessio'
  | 'Mattia Lo Curto'
  | 'Andrea Gamba';

export interface PlayerStats {
  player: Player;
  totalWins: number;
  favoriteFinishingShots: Array<{
    shot: string;
    count: number;
  }>;
  winsByGameType: Record<GameType, number>;
  recentWins: number; // For recent winners ranking
  bestHandTurn?: number; // Best hand/turn record
  highestScore?: number; // Highest score achieved
}

export interface ShotType {
  type: 'S' | 'D' | 'T';
  number: number | 'Bull';
  label: string;
}

export interface Records {
  highestScore: {
    score: number;
    player: Player;
    date: string;
  } | null;
  fewestHands: {
    hands: number;
    player: Player;
    date: string;
    gameType: GameType;
  } | null;
  mostVictorious: {
    player: Player;
    wins: number;
  } | null;
  mostUsedShot: {
    shot: string;
    count: number;
  } | null;
}