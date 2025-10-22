export interface Database {
  public: {
    Tables: {
      games: {
        Row: {
          id: string;
          created_at: string;
          game_type: string;
          winner: string;
          finishing_shot: string;
          hand_turn: number | null;
          high_score: number | null;
        };
        Insert: {
          id?: string;
          created_at?: string;
          game_type: string;
          winner: string;
          finishing_shot: string;
          hand_turn?: number | null;
          high_score?: number | null;
        };
        Update: {
          id?: string;
          created_at?: string;
          game_type?: string;
          winner?: string;
          finishing_shot?: string;
          hand_turn?: number | null;
          high_score?: number | null;
        };
      };
    };
  };
}