/*
  # Create games table for Soft Darts Tracker

  1. New Tables
    - `games`
      - `id` (uuid, primary key)
      - `created_at` (timestamp)
      - `game_type` (text) - Type of dart game
      - `winner` (text) - Name of the winner
      - `finishing_shot` (text) - The finishing shot used
      - `hand_turn` (integer, nullable) - Hand/turn number
      - `high_score` (integer, nullable) - High score for High Score games

  2. Security
    - Enable RLS on `games` table
    - Add policy for anyone to read and insert games (public access)
*/

CREATE TABLE IF NOT EXISTS games (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  game_type text NOT NULL,
  winner text NOT NULL,
  finishing_shot text NOT NULL,
  hand_turn integer,
  high_score integer
);

ALTER TABLE games ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read games
CREATE POLICY "Anyone can read games"
  ON games
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Allow anyone to insert games
CREATE POLICY "Anyone can insert games"
  ON games
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Allow anyone to delete games
CREATE POLICY "Anyone can delete games"
  ON games
  FOR DELETE
  TO anon, authenticated
  USING (true);