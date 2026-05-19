-- Allow users to update and delete their own concerts
DROP POLICY IF EXISTS concerts_update_own ON public.concerts;
CREATE POLICY concerts_update_own ON public.concerts
  FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS concerts_delete_own ON public.concerts;
CREATE POLICY concerts_delete_own ON public.concerts
  FOR DELETE TO authenticated
  USING (auth.uid() = user_id);
