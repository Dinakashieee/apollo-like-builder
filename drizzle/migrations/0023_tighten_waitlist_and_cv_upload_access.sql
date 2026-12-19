DROP POLICY "Anyone can join waitlist" ON public.waitlist_signups;
CREATE POLICY "Anyone can join waitlist with valid details" ON public.waitlist_signups
FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'waiting'::public.waitlist_status
  AND length(btrim(full_name)) BETWEEN 1 AND 200
  AND length(btrim(business_name)) BETWEEN 1 AND 200
  AND length(btrim(designation)) BETWEEN 1 AND 200
  AND length(email) BETWEEN 3 AND 320
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND length(btrim(mobile)) BETWEEN 3 AND 50
  AND length(coalesce(notes, '')) <= 4000
);

DROP POLICY "Public applicants upload CVs" ON storage.objects;