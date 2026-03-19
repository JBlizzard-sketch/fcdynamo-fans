-- Drop the overly permissive SELECT policy on tickets
DROP POLICY IF EXISTS "Users can view own tickets by phone" ON public.tickets;

-- No public SELECT needed — tickets contain PII and are managed via admin ALL policy.
