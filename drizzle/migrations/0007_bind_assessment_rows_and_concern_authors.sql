DROP POLICY IF EXISTS "Users own answers" ON public.ae_answers;
CREATE POLICY "Users own answers" ON public.ae_answers
  FOR ALL TO authenticated
  USING (
    auth.uid() = user_id
    AND EXISTS (SELECT 1 FROM public.ae_sessions s WHERE s.id = ae_answers.session_id AND s.user_id = auth.uid())
  )
  WITH CHECK (
    auth.uid() = user_id
    AND EXISTS (SELECT 1 FROM public.ae_sessions s WHERE s.id = ae_answers.session_id AND s.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "Users insert own evidence" ON public.ae_evidence;
CREATE POLICY "Users insert own evidence" ON public.ae_evidence
  FOR INSERT TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    AND EXISTS (SELECT 1 FROM public.ae_sessions s WHERE s.id = ae_evidence.session_id AND s.user_id = auth.uid())
  );

REVOKE UPDATE ON public.vocational_concerns FROM authenticated;
GRANT UPDATE (status, ai_response) ON public.vocational_concerns TO authenticated;