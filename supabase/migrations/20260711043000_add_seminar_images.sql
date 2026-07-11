ALTER TABLE public.seminars
ADD COLUMN IF NOT EXISTS image_path text;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'seminar-images',
  'seminar-images',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO UPDATE
SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

CREATE POLICY "anyone can view seminar images"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'seminar-images');

CREATE POLICY "anyone can upload seminar images"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (bucket_id = 'seminar-images');
