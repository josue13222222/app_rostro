/*
  # Create Face Analyses Table

  1. New Tables
    - `face_analyses`
      - `id` (uuid, primary key) - Unique identifier for each analysis
      - `mood_emotion` (text) - The detected emotion (e.g., "Feliz", "Triste")
      - `mood_description` (text) - Description of the mood
      - `mood_confidence` (integer) - Confidence percentage (0-100)
      - `age_range` (text) - Estimated age range (e.g., "25-30")
      - `gender_type` (text) - Detected gender (Masculino/Femenino)
      - `gender_confidence` (integer) - Gender confidence percentage (0-100)
      - `skin_condition` (text) - Skin condition assessment
      - `skin_description` (text) - Detailed skin description
      - `recommendations` (jsonb) - Array of recommendations
      - `created_at` (timestamptz) - Timestamp of analysis

  2. Security
    - Enable RLS on `face_analyses` table
    - Add policy for public access (since no authentication is required)
    
  3. Important Notes
    - This app does not require authentication
    - All users can read and create analyses
    - Data is stored for history tracking
*/

CREATE TABLE IF NOT EXISTS face_analyses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  mood_emotion text NOT NULL,
  mood_description text NOT NULL,
  mood_confidence integer NOT NULL DEFAULT 0,
  age_range text NOT NULL,
  gender_type text NOT NULL,
  gender_confidence integer NOT NULL DEFAULT 0,
  skin_condition text NOT NULL,
  skin_description text NOT NULL,
  recommendations jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE face_analyses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view face analyses"
  ON face_analyses
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can insert face analyses"
  ON face_analyses
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can delete face analyses"
  ON face_analyses
  FOR DELETE
  TO anon
  USING (true);

CREATE INDEX IF NOT EXISTS face_analyses_created_at_idx ON face_analyses(created_at DESC);
