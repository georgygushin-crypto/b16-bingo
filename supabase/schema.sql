-- Applied remotely as create_b16_rooms. Guest tokens are checked by the Edge Function.
CREATE TABLE public.b16_rooms (
 code text PRIMARY KEY CHECK (code ~ '^[A-F0-9]{10}$'),
 data text NOT NULL,
 revision integer NOT NULL DEFAULT 0,
 expires bigint NOT NULL
);
ALTER TABLE public.b16_rooms ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.b16_rooms FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.b16_rooms TO service_role;
CREATE INDEX b16_rooms_expires_idx ON public.b16_rooms(expires);
