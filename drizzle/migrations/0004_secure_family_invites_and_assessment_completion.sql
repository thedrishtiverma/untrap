REVOKE UPDATE ON TABLE public.vocational_decisions FROM PUBLIC, anon, authenticated;
GRANT UPDATE (title, learner_priorities, parent_priorities, learner_notes, parent_notes, shortlisted_trade_ids, status) ON TABLE public.vocational_decisions TO authenticated;

DROP POLICY IF EXISTS "Users own sessions" ON public.ae_sessions;
CREATE POLICY "Users view own sessions"
  ON public.ae_sessions
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);
CREATE POLICY "Users create own sessions"
  ON public.ae_sessions
  FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Users delete own sessions"
  ON public.ae_sessions
  FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);
REVOKE UPDATE ON TABLE public.ae_sessions FROM PUBLIC, anon, authenticated;