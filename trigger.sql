-- trigger.sql (18. Dezember 2026) — Spalte geaendert_am und Trigger
-- für die Tabelle versuch (das wichtigste Ding aus DATEN.md).
-- Von mir selbst im SQL Editor von Supabase auszuführen.
--
-- Was dieser Block tut:
--   1. Die Tabelle versuch bekommt die neue Spalte geaendert_am
--      (timestamptz, Voreinstellung now()): Beim Eintragen einer
--      neuen Zeile steht darin von selbst der Zeitpunkt des
--      Eintragens.
--   2. Ein Trigger setzt bei JEDEM Ändern (update) einer Zeile die
--      Spalte geaendert_am automatisch auf den jetzigen Zeitpunkt —
--      ohne dass die App daran denken muss.
--   3. Niemand kann die Spalte auf einen falschen Wert setzen: Sie
--      steht bewusst NICHT im Ändern-Recht der App-Rolle (Block 13
--      in datenbank.sql gibt update nur auf die Datenspalten) —
--      einzig der Trigger schreibt sie.
--
-- Sicherheit der Trigger-Funktion (Supabase-Empfehlung):
--   - OHNE „security definer": Die Funktion läuft mit den Rechten
--     der Person, die das Ändern auslöst — sie gewinnt also keine
--     zusätzlichen Rechte dazu.
--   - MIT „set search_path = ''": Die Funktion sucht Namen (Funk-
--     tionen, Spalten) nirgendwo anders hin — ein Angreifer kann
--     ihr nichts unterjubeln, indem er ein gleichnamiges Objekt in
--     ein anderes Schema legt. Eingebaute Funktionen wie now()
--     wohnen im System-Schema pg_catalog, das immer zuerst geprüft
--     wird — darum funktioniert now() auch mit leerem Suchpfad.
--
-- Mehrfach ausführbar: „add column if not exists", „create or
-- replace function" und „drop trigger if exists" + „create trigger"
-- laufen auch beim zweiten Mal ohne Fehler durch.

-- ------------------------------------------------------------------
-- Teil 1: Die neue Spalte (mehrfach ausführbar).
-- ------------------------------------------------------------------
alter table public.versuch
  add column if not exists geaendert_am timestamptz default now();

-- ------------------------------------------------------------------
-- Teil 2: Die Trigger-Funktion. Sie bekommt von der Datenbank die
-- Zeile („new"), die gerade geändert wird, setzt darin die Spalte
-- geaendert_am auf den jetzigen Zeitpunkt und gibt die Zeile zurück.
-- ------------------------------------------------------------------
create or replace function public.versuch_geaendert_am_setzen()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.geaendert_am := now();
  return new;
end;
$$;

-- ------------------------------------------------------------------
-- Teil 3: Der Trigger. „before update" heißt: Er läuft VOR dem
-- Speichern der geänderten Zeile — darum sieht die gespeicherte
-- Zeile den neuen Zeitpunkt schon. „for each row" heißt: einmal je
-- geänderter Zeile.
-- ------------------------------------------------------------------
drop trigger if exists versuch_geaendert_am on public.versuch;
create trigger versuch_geaendert_am
  before update on public.versuch
  for each row
  execute function public.versuch_geaendert_am_setzen();

-- ------------------------------------------------------------------
-- Zum Nachsehen (als Kommentar, hier im Editor markieren und unten
-- auf „Run" klicken, wenn du es einzeln ausprobieren willst):
--
--   1. Spalte da? Trigger da?
--      select column_name from information_schema.columns
--        where table_schema = 'public' and table_name = 'versuch'
--          and column_name = 'geaendert_am';
--      select tgname from pg_trigger
--        where tgrelid = 'public.versuch'::regclass and not tgisinternal;
--
--   2. Probieren: Eine Zeile ändern (nur zu Testzwecken, als
--      Administrator im Editor erlaubt) und dann nachsehen:
--      update public.versuch set stoppuhr_laeuft = stoppuhr_laeuft
--        where id = (select min(id) from public.versuch);
--      select id, geaendert_am, created_at from public.versuch
--        order by id limit 1;   -- geaendert_am = jetzt
--
--   3. Wieder wegnehmen (falls je gewünscht):
--      drop trigger if exists versuch_geaendert_am on public.versuch;
--      drop function if exists public.versuch_geaendert_am_setzen();
--      alter table public.versuch
--        drop column if exists geaendert_am;
-- ------------------------------------------------------------------
