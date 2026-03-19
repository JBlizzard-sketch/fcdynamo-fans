-- Tighten motm_votes INSERT: only allow voting on active polls with a non-empty voter_ip
DROP POLICY IF EXISTS "Anyone can vote" ON public.motm_votes;

CREATE POLICY "Anyone can vote on active polls"
ON public.motm_votes
FOR INSERT
TO anon, authenticated
WITH CHECK (
  voter_ip IS NOT NULL
  AND length(voter_ip) >= 7
  AND EXISTS (
    SELECT 1 FROM public.motm_polls
    WHERE motm_polls.id = poll_id
      AND motm_polls.is_active = true
  )
);