ALTER TABLE public.chat_messages
ADD COLUMN is_trusted boolean NOT NULL DEFAULT false;

DROP POLICY IF EXISTS "own messages" ON public.chat_messages;

CREATE POLICY "users can read own chat messages"
ON public.chat_messages
FOR SELECT
TO authenticated
USING ((SELECT auth.uid()) = user_id);

CREATE POLICY "users can insert own chat messages"
ON public.chat_messages
FOR INSERT
TO authenticated
WITH CHECK ((SELECT auth.uid()) = user_id AND role = 'user' AND is_trusted = false);

CREATE POLICY "users can update own user messages"
ON public.chat_messages
FOR UPDATE
TO authenticated
USING ((SELECT auth.uid()) = user_id AND role = 'user')
WITH CHECK ((SELECT auth.uid()) = user_id AND role = 'user' AND is_trusted = false);

CREATE POLICY "users can delete own chat messages"
ON public.chat_messages
FOR DELETE
TO authenticated
USING ((SELECT auth.uid()) = user_id);