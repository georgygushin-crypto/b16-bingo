CREATE EXTENSION IF NOT EXISTS pg_cron; SELECT cron.schedule('b16-expired-rooms','* * * * *', $$DELETE FROM public.b16_rooms WHERE expires <= (extract(epoch from now()) * 1000)::bigint$$);
