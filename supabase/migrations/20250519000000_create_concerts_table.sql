-- Concert Cost Tracker: concerts table with RLS
CREATE TABLE IF NOT EXISTS public.concerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  concert_name text NOT NULL,
  artist text NOT NULL,
  venue text NOT NULL,
  city text NOT NULL,
  state text NOT NULL,
  concert_date date NOT NULL,
  distance_from_home numeric(8, 2) NOT NULL DEFAULT 0,
  hours_at_event numeric(5, 2) NOT NULL DEFAULT 1,
  ticket_cost numeric(10, 2) NOT NULL DEFAULT 0,
  ticket_fees numeric(10, 2) NOT NULL DEFAULT 0,
  parking_cost numeric(10, 2) NOT NULL DEFAULT 0,
  food_drink_cost numeric(10, 2) NOT NULL DEFAULT 0,
  merchandise_cost numeric(10, 2) NOT NULL DEFAULT 0,
  lodging_cost numeric(10, 2) NOT NULL DEFAULT 0,
  travel_cost numeric(10, 2) NOT NULL DEFAULT 0,
  other_cost numeric(10, 2) NOT NULL DEFAULT 0,
  fun_rating smallint NOT NULL CHECK (fun_rating >= 1 AND fun_rating <= 10),
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS concerts_user_id_idx ON public.concerts (user_id);
CREATE INDEX IF NOT EXISTS concerts_concert_date_idx ON public.concerts (concert_date DESC);

ALTER TABLE public.concerts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS concerts_select_own ON public.concerts;
CREATE POLICY concerts_select_own ON public.concerts
  FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS concerts_insert_own ON public.concerts;
CREATE POLICY concerts_insert_own ON public.concerts
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);
