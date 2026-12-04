REVOKE INSERT ON TABLE public.vocational_decisions FROM PUBLIC, anon, authenticated;
GRANT INSERT (owner_user_id, title) ON TABLE public.vocational_decisions TO authenticated;

REVOKE INSERT ON TABLE public.ae_sessions FROM PUBLIC, anon, authenticated;
GRANT INSERT (user_id, version_id, current_layer_id, current_question_id, device) ON TABLE public.ae_sessions TO authenticated;