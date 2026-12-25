/*
# Restrict contact message browser access

1. Modified Tables
- `public.contact_messages` keeps the existing contact form columns and stored submissions unchanged.

2. Security Changes
- Revoke SELECT, UPDATE, and DELETE from the anonymous and authenticated browser roles.
- Keep INSERT available because visitors must be able to submit the contact form.
- Preserve the existing row-level security policies that deny public reads, edits, and deletes.

3. Important Notes
- This migration changes privileges only; it does not remove or alter any contact submissions.
- The portfolio does not expose a browser-side message management screen.
*/

REVOKE SELECT, UPDATE, DELETE ON public.contact_messages FROM anon, authenticated;
GRANT INSERT ON public.contact_messages TO anon, authenticated;