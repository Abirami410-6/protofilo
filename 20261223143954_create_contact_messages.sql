/*
# Create contact messages table

1. New Tables
- `contact_messages` stores portfolio contact form submissions for the owner to review later.
- `id` (uuid, primary key) uniquely identifies each message.
- `name` (text) stores the visitor's name.
- `email` (text) stores the visitor's reply email address.
- `subject` (text) stores the message subject.
- `message` (text) stores the visitor's message body.
- `created_at` (timestamptz) records when the submission was received.

2. Security
- Row level security is enabled.
- Anonymous and authenticated visitors may insert contact submissions.
- Contact submissions cannot be read, changed, or deleted through the browser-facing Data API.
- Only the minimum INSERT grant is provided to the visitor roles.

3. Important Notes
- This is a single-tenant portfolio with no sign-in screen, so visitor submissions use the anon role.
- The frontend validates the form before sending, while database checks ensure required content is present at the data boundary.
*/

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(trim(name)) BETWEEN 2 AND 120),
  email text NOT NULL CHECK (char_length(trim(email)) BETWEEN 5 AND 254),
  subject text NOT NULL CHECK (char_length(trim(subject)) BETWEEN 2 AND 160),
  message text NOT NULL CHECK (char_length(trim(message)) BETWEEN 10 AND 5000),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON public.contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Contact messages are not publicly readable" ON public.contact_messages;
CREATE POLICY "Contact messages are not publicly readable"
ON public.contact_messages FOR SELECT
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "Visitors can submit contact messages" ON public.contact_messages;
CREATE POLICY "Visitors can submit contact messages"
ON public.contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(trim(name)) BETWEEN 2 AND 120
  AND char_length(trim(email)) BETWEEN 5 AND 254
  AND char_length(trim(subject)) BETWEEN 2 AND 160
  AND char_length(trim(message)) BETWEEN 10 AND 5000
);

DROP POLICY IF EXISTS "Contact messages cannot be changed publicly" ON public.contact_messages;
CREATE POLICY "Contact messages cannot be changed publicly"
ON public.contact_messages FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "Contact messages cannot be deleted publicly" ON public.contact_messages;
CREATE POLICY "Contact messages cannot be deleted publicly"
ON public.contact_messages FOR DELETE
TO anon, authenticated
USING (false);