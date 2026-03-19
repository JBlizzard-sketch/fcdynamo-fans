-- Prevent duplicate votes from the same voter on the same poll
ALTER TABLE public.motm_votes
ADD CONSTRAINT motm_votes_poll_voter_unique UNIQUE (poll_id, voter_ip);