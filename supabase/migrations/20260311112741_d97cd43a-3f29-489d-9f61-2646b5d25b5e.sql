
-- Team role enum
CREATE TYPE public.team_role AS ENUM ('player', 'coach', 'staff', 'admin');

-- Team members (approved users with team roles)
CREATE TABLE public.team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role team_role NOT NULL DEFAULT 'player',
  approved boolean DEFAULT false,
  display_name text NOT NULL,
  jersey_number integer,
  position text,
  last_active_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id)
);

-- Team channels (group chats)
CREATE TABLE public.team_channels (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  channel_type text NOT NULL DEFAULT 'group', -- 'group', 'announcement', 'feedback'
  allowed_roles team_role[] DEFAULT '{player,coach,staff,admin}',
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

-- Team messages in channels
CREATE TABLE public.team_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  channel_id uuid REFERENCES public.team_channels(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  content text NOT NULL,
  file_url text,
  file_name text,
  is_announcement boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Direct messages
CREATE TABLE public.team_dms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  receiver_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  content text NOT NULL,
  file_url text,
  file_name text,
  read_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Player stats (editable by admin/coach)
CREATE TABLE public.player_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  matches_played integer DEFAULT 0,
  goals integer DEFAULT 0,
  assists integer DEFAULT 0,
  clean_sheets integer DEFAULT 0,
  yellow_cards integer DEFAULT 0,
  red_cards integer DEFAULT 0,
  minutes_played integer DEFAULT 0,
  rating numeric(3,1) DEFAULT 0.0,
  updated_at timestamptz DEFAULT now()
);

-- Team signup requests
CREATE TABLE public.team_signup_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  requested_role team_role DEFAULT 'player',
  full_name text NOT NULL,
  phone text,
  position text,
  jersey_number integer,
  status text NOT NULL DEFAULT 'pending',
  reviewed_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

-- Security definer functions for team role checks
CREATE OR REPLACE FUNCTION public.get_team_role(_user_id uuid)
RETURNS team_role
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT role FROM team_members WHERE user_id = _user_id AND approved = true
$$;

CREATE OR REPLACE FUNCTION public.is_team_member(_user_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM team_members WHERE user_id = _user_id AND approved = true)
$$;

-- RLS on all tables
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_channels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_dms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.player_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_signup_requests ENABLE ROW LEVEL SECURITY;

-- team_members policies
CREATE POLICY "Team members read own team" ON public.team_members
FOR SELECT TO authenticated USING (is_team_member(auth.uid()) OR has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins manage team_members" ON public.team_members
FOR ALL TO authenticated USING (has_role(auth.uid(), 'admin')) WITH CHECK (has_role(auth.uid(), 'admin'));

-- team_channels policies
CREATE POLICY "Team members read channels" ON public.team_channels
FOR SELECT TO authenticated USING (is_team_member(auth.uid()));

CREATE POLICY "Admin/coach create channels" ON public.team_channels
FOR INSERT TO authenticated WITH CHECK (
  get_team_role(auth.uid()) IN ('admin', 'coach') OR has_role(auth.uid(), 'admin')
);

CREATE POLICY "Admin manage channels" ON public.team_channels
FOR ALL TO authenticated USING (has_role(auth.uid(), 'admin')) WITH CHECK (has_role(auth.uid(), 'admin'));

-- team_messages policies
CREATE POLICY "Team members read messages" ON public.team_messages
FOR SELECT TO authenticated USING (is_team_member(auth.uid()));

CREATE POLICY "Team members send messages" ON public.team_messages
FOR INSERT TO authenticated WITH CHECK (
  is_team_member(auth.uid()) AND auth.uid() = user_id
);

CREATE POLICY "Users delete own messages" ON public.team_messages
FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Admin delete any message" ON public.team_messages
FOR DELETE TO authenticated USING (has_role(auth.uid(), 'admin'));

-- team_dms policies
CREATE POLICY "Users read own DMs" ON public.team_dms
FOR SELECT TO authenticated USING (
  auth.uid() = sender_id OR auth.uid() = receiver_id
);

CREATE POLICY "Users send DMs" ON public.team_dms
FOR INSERT TO authenticated WITH CHECK (
  is_team_member(auth.uid()) AND auth.uid() = sender_id
);

CREATE POLICY "Users update own received DMs" ON public.team_dms
FOR UPDATE TO authenticated USING (auth.uid() = receiver_id);

-- player_stats policies
CREATE POLICY "Team members read stats" ON public.player_stats
FOR SELECT TO authenticated USING (is_team_member(auth.uid()));

CREATE POLICY "Admin/coach manage stats" ON public.player_stats
FOR ALL TO authenticated USING (
  get_team_role(auth.uid()) IN ('admin', 'coach') OR has_role(auth.uid(), 'admin')
) WITH CHECK (
  get_team_role(auth.uid()) IN ('admin', 'coach') OR has_role(auth.uid(), 'admin')
);

-- team_signup_requests policies
CREATE POLICY "Users insert own signup" ON public.team_signup_requests
FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users read own signup" ON public.team_signup_requests
FOR SELECT TO authenticated USING (auth.uid() = user_id OR has_role(auth.uid(), 'admin'));

CREATE POLICY "Admin manage signups" ON public.team_signup_requests
FOR ALL TO authenticated USING (has_role(auth.uid(), 'admin')) WITH CHECK (has_role(auth.uid(), 'admin'));

-- Seed default channels
INSERT INTO public.team_channels (name, description, channel_type, allowed_roles) VALUES
  ('Full Squad', 'General squad announcements and discussions', 'group', '{player,coach,staff,admin}'),
  ('Defenders Group', 'Defensive tactics and coordination', 'group', '{player,coach,staff,admin}'),
  ('Midfield Group', 'Midfield strategies and game plans', 'group', '{player,coach,staff,admin}'),
  ('Attackers Group', 'Attacking plays and finishing drills', 'group', '{player,coach,staff,admin}'),
  ('Coaching Staff', 'Coaches-only discussions', 'group', '{coach,staff,admin}'),
  ('Announcements', 'Official club announcements (admin/coach only)', 'announcement', '{player,coach,staff,admin}'),
  ('Player Feedback', 'Players submit feedback to coaching staff', 'feedback', '{player,coach,staff,admin}');

-- Create storage bucket for team files
INSERT INTO storage.buckets (id, name, public) VALUES ('team-files', 'team-files', false)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS for team-files bucket
CREATE POLICY "Team members upload files" ON storage.objects
FOR INSERT TO authenticated WITH CHECK (
  bucket_id = 'team-files' AND is_team_member(auth.uid())
);

CREATE POLICY "Team members read files" ON storage.objects
FOR SELECT TO authenticated USING (
  bucket_id = 'team-files' AND is_team_member(auth.uid())
);

-- Update last_active trigger
CREATE OR REPLACE FUNCTION public.update_team_last_active()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  UPDATE team_members SET last_active_at = now() WHERE user_id = NEW.user_id;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_team_msg_active AFTER INSERT ON public.team_messages
FOR EACH ROW EXECUTE FUNCTION update_team_last_active();

CREATE TRIGGER trg_team_dm_active AFTER INSERT ON public.team_dms
FOR EACH ROW EXECUTE FUNCTION update_team_last_active();
