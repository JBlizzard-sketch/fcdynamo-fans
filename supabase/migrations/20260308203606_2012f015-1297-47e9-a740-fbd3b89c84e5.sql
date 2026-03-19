CREATE POLICY "Auth users upload forum images"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'club-images'
  AND (storage.foldername(name))[1] = 'forum'
);