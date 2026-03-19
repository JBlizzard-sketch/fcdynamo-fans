
-- ============ LIVE MATCH CENTER TABLES ============

-- Match events (goals, cards, substitutions)
CREATE TABLE public.match_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  fixture_id uuid REFERENCES public.fixtures(id) ON DELETE CASCADE NOT NULL,
  minute integer NOT NULL,
  event_type text NOT NULL CHECK (event_type IN ('goal', 'yellow_card', 'red_card', 'substitution', 'penalty', 'own_goal', 'assist')),
  player_name text NOT NULL,
  team text NOT NULL,
  detail text,
  created_at timestamptz DEFAULT now()
);

-- Match commentary
CREATE TABLE public.match_commentary (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  fixture_id uuid REFERENCES public.fixtures(id) ON DELETE CASCADE NOT NULL,
  minute integer NOT NULL,
  text text NOT NULL,
  is_key_moment boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Match stats (live stats per fixture)
CREATE TABLE public.match_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  fixture_id uuid REFERENCES public.fixtures(id) ON DELETE CASCADE NOT NULL UNIQUE,
  home_possession integer DEFAULT 50,
  away_possession integer DEFAULT 50,
  home_shots integer DEFAULT 0,
  away_shots integer DEFAULT 0,
  home_shots_on_target integer DEFAULT 0,
  away_shots_on_target integer DEFAULT 0,
  home_corners integer DEFAULT 0,
  away_corners integer DEFAULT 0,
  home_fouls integer DEFAULT 0,
  away_fouls integer DEFAULT 0,
  home_offsides integer DEFAULT 0,
  away_offsides integer DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

-- ============ MEMBERSHIP TABLES ============

-- Fan profiles
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text,
  avatar_url text,
  favorite_player_id uuid REFERENCES public.players(id) ON DELETE SET NULL,
  phone text,
  bio text,
  membership_tier text DEFAULT 'free' CHECK (membership_tier IN ('free', 'premium', 'vip')),
  membership_expires_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Member-only content
CREATE TABLE public.member_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  excerpt text NOT NULL,
  content text NOT NULL,
  image text,
  category text DEFAULT 'Behind the Scenes',
  required_tier text DEFAULT 'premium' CHECK (required_tier IN ('free', 'premium', 'vip')),
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ============ RLS POLICIES ============

ALTER TABLE public.match_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.match_commentary ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.match_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.member_content ENABLE ROW LEVEL SECURITY;

-- Match events: public read, admin write
CREATE POLICY "Public read match_events" ON public.match_events FOR SELECT USING (true);
CREATE POLICY "Admins manage match_events" ON public.match_events FOR ALL USING (has_role(auth.uid(), 'admin')) WITH CHECK (has_role(auth.uid(), 'admin'));

-- Match commentary: public read, admin write
CREATE POLICY "Public read match_commentary" ON public.match_commentary FOR SELECT USING (true);
CREATE POLICY "Admins manage match_commentary" ON public.match_commentary FOR ALL USING (has_role(auth.uid(), 'admin')) WITH CHECK (has_role(auth.uid(), 'admin'));

-- Match stats: public read, admin write
CREATE POLICY "Public read match_stats" ON public.match_stats FOR SELECT USING (true);
CREATE POLICY "Admins manage match_stats" ON public.match_stats FOR ALL USING (has_role(auth.uid(), 'admin')) WITH CHECK (has_role(auth.uid(), 'admin'));

-- Profiles: users read/update own, public read basic info
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Public can view profiles" ON public.profiles FOR SELECT USING (true);

-- Member content: tiered access
CREATE POLICY "Public read free member_content" ON public.member_content FOR SELECT USING (
  required_tier = 'free' AND published = true
);
CREATE POLICY "Premium read member_content" ON public.member_content FOR SELECT USING (
  published = true AND EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() 
    AND membership_tier IN ('premium', 'vip')
    AND (membership_expires_at IS NULL OR membership_expires_at > now())
  )
);
CREATE POLICY "Admins manage member_content" ON public.member_content FOR ALL USING (has_role(auth.uid(), 'admin')) WITH CHECK (has_role(auth.uid(), 'admin'));

-- ============ ENABLE REALTIME ============
ALTER PUBLICATION supabase_realtime ADD TABLE public.fixtures;
ALTER PUBLICATION supabase_realtime ADD TABLE public.match_events;
ALTER PUBLICATION supabase_realtime ADD TABLE public.match_commentary;
ALTER PUBLICATION supabase_realtime ADD TABLE public.match_stats;

-- Trigger for profiles updated_at
CREATE TRIGGER handle_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Trigger for member_content updated_at
CREATE TRIGGER handle_member_content_updated_at
  BEFORE UPDATE ON public.member_content
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1)));
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
