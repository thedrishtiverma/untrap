CREATE TABLE public.daily_untrap_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  lesson_slug text NOT NULL CHECK (char_length(lesson_slug) BETWEEN 1 AND 80),
  day date NOT NULL,
  reflection text CHECK (reflection IS NULL OR char_length(reflection) <= 500),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, day)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.daily_untrap_log TO authenticated;
GRANT ALL ON public.daily_untrap_log TO service_role;

ALTER TABLE public.daily_untrap_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students read own daily untrap log" ON public.daily_untrap_log
  FOR SELECT TO authenticated USING ((select auth.uid()) = user_id);
CREATE POLICY "Students add own daily untrap log" ON public.daily_untrap_log
  FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Students edit own daily untrap log" ON public.daily_untrap_log
  FOR UPDATE TO authenticated USING ((select auth.uid()) = user_id) WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Students delete own daily untrap log" ON public.daily_untrap_log
  FOR DELETE TO authenticated USING ((select auth.uid()) = user_id);

ALTER TABLE public.roadmap_tasks ADD COLUMN completed_at timestamptz;

CREATE FUNCTION public.set_roadmap_task_completed_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  IF NEW.completed AND (TG_OP = 'INSERT' OR NOT OLD.completed) THEN
    NEW.completed_at := now();
  ELSIF NOT NEW.completed THEN
    NEW.completed_at := NULL;
  ELSE
    NEW.completed_at := OLD.completed_at;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER roadmap_tasks_set_completed_at
  BEFORE INSERT OR UPDATE ON public.roadmap_tasks
  FOR EACH ROW EXECUTE FUNCTION public.set_roadmap_task_completed_at();

CREATE INDEX roadmap_tasks_user_completed_at_idx ON public.roadmap_tasks (user_id, completed_at);