-- Round G: each week of Khu vườn Gaia remembers its own scenery
-- ({ backgroundId, light?, fx?, updatedAt }). Optional: until this runs, the app syncs the rest
-- of the weekly row and keeps the scene on the device.
alter table public.weekly_gardens add column if not exists scene jsonb;
