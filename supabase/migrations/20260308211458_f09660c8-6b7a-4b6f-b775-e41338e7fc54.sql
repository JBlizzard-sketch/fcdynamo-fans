
-- Add is_featured column to fixtures for weekly challenge
ALTER TABLE public.fixtures ADD COLUMN IF NOT EXISTS is_featured boolean DEFAULT false;

-- Add bonus_points column to predictions for featured match bonus
ALTER TABLE public.predictions ADD COLUMN IF NOT EXISTS is_bonus boolean DEFAULT false;

-- Update scoring function to award double points for featured matches
CREATE OR REPLACE FUNCTION public.score_predictions(p_fixture_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_score text;
  v_home int;
  v_away int;
  v_featured boolean;
  parts text[];
BEGIN
  SELECT score, is_featured INTO v_score, v_featured FROM fixtures WHERE id = p_fixture_id;
  IF v_score IS NULL THEN
    RAISE EXCEPTION 'Fixture has no score yet';
  END IF;

  parts := string_to_array(replace(v_score, ' ', ''), '-');
  v_home := parts[1]::int;
  v_away := parts[2]::int;

  UPDATE predictions SET 
    is_bonus = COALESCE(v_featured, false),
    points_awarded = (
      CASE
        WHEN predicted_home = v_home AND predicted_away = v_away THEN 3
        WHEN (predicted_home - predicted_away) > 0 AND (v_home - v_away) > 0 THEN 1
        WHEN (predicted_home - predicted_away) < 0 AND (v_home - v_away) < 0 THEN 1
        WHEN (predicted_home - predicted_away) = 0 AND (v_home - v_away) = 0 THEN 1
        ELSE 0
      END
    ) * (CASE WHEN COALESCE(v_featured, false) THEN 2 ELSE 1 END)
  WHERE fixture_id = p_fixture_id;
END;
$$;
