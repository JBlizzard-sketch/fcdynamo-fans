
-- MOTM Polls table
CREATE TABLE public.motm_polls (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  fixture_id uuid REFERENCES public.fixtures(id) ON DELETE CASCADE NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  UNIQUE(fixture_id)
);

-- MOTM Votes table
CREATE TABLE public.motm_votes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  poll_id uuid REFERENCES public.motm_polls(id) ON DELETE CASCADE NOT NULL,
  player_id uuid REFERENCES public.players(id) ON DELETE CASCADE NOT NULL,
  voter_ip text NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(poll_id, voter_ip)
);

-- RLS
ALTER TABLE public.motm_polls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.motm_votes ENABLE ROW LEVEL SECURITY;

-- Public read polls
CREATE POLICY "Public read motm_polls" ON public.motm_polls FOR SELECT USING (true);
-- Admins manage polls
CREATE POLICY "Admins manage motm_polls" ON public.motm_polls FOR ALL USING (has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Public read votes
CREATE POLICY "Public read motm_votes" ON public.motm_votes FOR SELECT USING (true);
-- Anyone can insert votes
CREATE POLICY "Anyone can vote" ON public.motm_votes FOR INSERT WITH CHECK (true);
