DROP POLICY IF EXISTS "view own or staff requests" ON public.vocational_counsellor_requests;
CREATE POLICY "view own or staff requests"
ON public.vocational_counsellor_requests
FOR SELECT
TO authenticated
USING (
  private.is_vocational_staff(auth.uid())
  OR (
    requested_by = auth.uid()
    AND (
      decision_id IS NULL
      OR private.is_decision_member(decision_id, auth.uid())
    )
  )
);