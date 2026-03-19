
-- Allow anonymous posts (user_id will be a placeholder UUID for anon posts)
-- Add anon_name column for anonymous poster display names
ALTER TABLE public.forum_posts ADD COLUMN IF NOT EXISTS anon_name text DEFAULT NULL;
ALTER TABLE public.forum_posts ALTER COLUMN user_id DROP NOT NULL;

-- Allow anon users to insert posts (with null user_id and anon_name set)
CREATE POLICY "Anon users create posts"
ON public.forum_posts
FOR INSERT
TO anon
WITH CHECK (
  user_id IS NULL
  AND anon_name IS NOT NULL
  AND length(anon_name) >= 2
  AND length(title) >= 3
  AND length(content) >= 5
);

-- Add anon_name to forum_comments too
ALTER TABLE public.forum_comments ADD COLUMN IF NOT EXISTS anon_name text DEFAULT NULL;
ALTER TABLE public.forum_comments ALTER COLUMN user_id DROP NOT NULL;

-- Allow anon users to insert comments
CREATE POLICY "Anon users create comments"
ON public.forum_comments
FOR INSERT
TO anon
WITH CHECK (
  user_id IS NULL
  AND anon_name IS NOT NULL
  AND length(anon_name) >= 2
  AND length(content) >= 2
);

-- Allow admins to delete any post (moderation)
CREATE POLICY "Admins delete any post"
ON public.forum_posts
FOR DELETE
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

-- Allow admins to update any post (pin/unpin)
CREATE POLICY "Admins update any post"
ON public.forum_posts
FOR UPDATE
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

-- Allow admins to delete any comment (moderation)
CREATE POLICY "Admins delete any comment"
ON public.forum_comments
FOR DELETE
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));
