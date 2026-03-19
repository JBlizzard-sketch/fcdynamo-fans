
-- Fix 1: Set search_path on handle_updated_at function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Fix 2: Restrict ticket insert to require phone number and reasonable data
DROP POLICY "Anyone can insert tickets" ON public.tickets;
CREATE POLICY "Anyone can insert tickets" ON public.tickets FOR INSERT WITH CHECK (
  phone IS NOT NULL AND length(phone) >= 10 AND quantity BETWEEN 1 AND 10
);
