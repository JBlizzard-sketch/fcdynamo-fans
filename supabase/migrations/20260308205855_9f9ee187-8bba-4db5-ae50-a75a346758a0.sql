
-- Predictions table
CREATE TABLE public.predictions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  fixture_id uuid NOT NULL REFERENCES public.fixtures(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  guest_id text,
  predicted_home integer NOT NULL,
  predicted_away integer NOT NULL,
  points_awarded integer,
  created_at timestamptz DEFAULT now(),
  CONSTRAINT unique_user_prediction UNIQUE (fixture_id, user_id),
  CONSTRAINT unique_guest_prediction UNIQUE (fixture_id, guest_id),
  CONSTRAINT must_have_identity CHECK (user_id IS NOT NULL OR guest_id IS NOT NULL)
);

ALTER TABLE public.predictions ENABLE ROW LEVEL SECURITY;

-- Anyone can read predictions
CREATE POLICY "Public read predictions"
  ON public.predictions FOR SELECT
  USING (true);

-- Authenticated users insert with their user_id
CREATE POLICY "Auth users insert predictions"
  ON public.predictions FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND guest_id IS NULL);

-- Anon users insert with guest_id only
CREATE POLICY "Anon insert predictions"
  ON public.predictions FOR INSERT TO anon
  WITH CHECK (user_id IS NULL AND guest_id IS NOT NULL);

-- Auth users can update own predictions (before match)
CREATE POLICY "Auth users update own predictions"
  ON public.predictions FOR UPDATE TO authenticated
  USING (user_id = auth.uid());

-- Anon users can update own predictions by guest_id
CREATE POLICY "Anon update own predictions"
  ON public.predictions FOR UPDATE TO anon
  USING (guest_id IS NOT NULL);

-- Admins manage all
CREATE POLICY "Admins manage predictions"
  ON public.predictions FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Score predictions function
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
  parts text[];
BEGIN
  SELECT score INTO v_score FROM fixtures WHERE id = p_fixture_id;
  IF v_score IS NULL THEN
    RAISE EXCEPTION 'Fixture has no score yet';
  END IF;

  parts := string_to_array(replace(v_score, ' ', ''), '-');
  v_home := parts[1]::int;
  v_away := parts[2]::int;

  UPDATE predictions SET points_awarded = CASE
    WHEN predicted_home = v_home AND predicted_away = v_away THEN 3
    WHEN (predicted_home - predicted_away) > 0 AND (v_home - v_away) > 0 THEN 1
    WHEN (predicted_home - predicted_away) < 0 AND (v_home - v_away) < 0 THEN 1
    WHEN (predicted_home - predicted_away) = 0 AND (v_home - v_away) = 0 THEN 1
    ELSE 0
  END
  WHERE fixture_id = p_fixture_id;
END;
$$;

-- Leaderboard function (registered users only)
CREATE OR REPLACE FUNCTION public.get_prediction_leaderboard(p_season text DEFAULT '2025/26')
RETURNS TABLE(
  user_id uuid,
  display_name text,
  avatar_url text,
  total_points bigint,
  prediction_count bigint,
  exact_scores bigint
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT
    p.user_id,
    pr.display_name,
    pr.avatar_url,
    COALESCE(SUM(p.points_awarded), 0) AS total_points,
    COUNT(*) AS prediction_count,
    COUNT(*) FILTER (WHERE p.points_awarded = 3) AS exact_scores
  FROM predictions p
  JOIN fixtures f ON f.id = p.fixture_id
  JOIN profiles pr ON pr.id = p.user_id
  WHERE p.user_id IS NOT NULL
    AND f.season = p_season
  GROUP BY p.user_id, pr.display_name, pr.avatar_url
  ORDER BY total_points DESC, exact_scores DESC
$$;

-- Auto-score trigger when fixture score is updated
CREATE OR REPLACE FUNCTION public.auto_score_predictions()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  IF NEW.score IS NOT NULL AND (OLD.score IS NULL OR OLD.score != NEW.score) THEN
    PERFORM score_predictions(NEW.id);
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_auto_score_predictions
  AFTER UPDATE OF score ON public.fixtures
  FOR EACH ROW
  EXECUTE FUNCTION auto_score_predictions();

-- Claim guest predictions function
CREATE OR REPLACE FUNCTION public.claim_guest_predictions(p_guest_id text)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  claimed int;
BEGIN
  UPDATE predictions
  SET user_id = auth.uid(), guest_id = NULL
  WHERE guest_id = p_guest_id AND user_id IS NULL
    AND NOT EXISTS (
      SELECT 1 FROM predictions p2
      WHERE p2.fixture_id = predictions.fixture_id AND p2.user_id = auth.uid()
    );
  GET DIAGNOSTICS claimed = ROW_COUNT;
  RETURN claimed;
END;
$$;
