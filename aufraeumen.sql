-- ------------------------------------------------------------------
-- Aufräumen (18. Dezember 2026): Ein Nacht-Auftrag (pg_cron) für die
-- Tabelle ki_nutzung. Der Zähler fürs KI-Limit liest nur die Zeilen
-- der letzten 24 Stunden — alles Ältere ist Müll und wird jede Nacht
-- gelöscht. Vorgabe: älter als 2 Tage, damit auch dann nichts aus
-- dem Zähl-Fenster fällt, wenn der Auftrag mal einen Tag schläft.
--
-- Warum das die Hausregel „Löschen = niemand" (Block 16) nicht
-- verletzt: Diese Regel soll verhindern, dass eine Person ihre
-- EIGENEN frischen Zähler-Zeilen löscht, um das Limit von 50
-- Anfragen in 24 Stunden zurückzusetzen. Dieser Auftrag löscht nur
-- Zeilen, die ÄLTER als 2 Tage sind — innerhalb der letzten 24
-- Stunden bleibt alles stehen, am Limit ändert er also nichts. Er
-- läuft außerdem als die Verwalterin, die ihn hier im SQL-Editor
-- anlegt (Besitzerin der Tabelle), nicht als angemeldete App-Nutzerin.
--
-- Mehrfach ausführbar: Die Erweiterung wird nur angelegt, wenn sie
-- fehlt, und ein schon vorhandener Auftrag mit demselben Namen wird
-- zuerst abgemeldet und dann neu eingesetzt — es gibt nie zwei
-- Aufträge mit demselben Namen.
-- ------------------------------------------------------------------

-- Teil 1: Die Erweiterung pg_cron einschalten („if not exists" macht
-- den Schritt mehrfach ausführbar — ist sie schon da, passiert nichts).
create extension if not exists pg_cron;

-- Teil 2: Der Verwalter-Rolle das Lesen im cron-Schema erlauben —
-- sonst sehen die Nachschau-Abfragen unten ins Leere (Vorgabe aus der
-- Supabase-Anleitung zu pg_cron; mehrfach ausführbar, grant geht oft).
grant usage on schema cron to postgres;
grant all privileges on all tables in schema cron to postgres;

-- Teil 3: Einen schon vorhandenen Auftrag mit demselben Namen zuerst
-- abmelden — so läuft der Block mehrfach durch, ohne den Auftrag
-- doppelt anzulegen.
do $$
begin
  if exists (select 1 from cron.job where jobname = 'ki-nutzung-aufraeumen') then
    perform cron.unschedule('ki-nutzung-aufraeumen');
  end if;
end $$;

-- Teil 4: Den Auftrag anlegen. Erste Zeile: der Name. Zweite Zeile:
-- der Zeitplan „30 2 * * *" — in der Reihenfolge Minute Stunde Tag
-- Monat Wochentag, also JEDEN Tag um 2:30 Uhr UTC (in Deutschland
-- ist das 3:30 Uhr Winterzeit, 4:30 Uhr Sommerzeit). Dritte Zeile:
-- der Befehl — lösche aus ki_nutzung alle Zeilen, deren Spalte
-- „erstellt" (die echte Zeitspalte der Tabelle, Block 16 in
-- datenbank.sql) älter als 2 Tage ist.
select cron.schedule(
  'ki-nutzung-aufraeumen',
  '30 2 * * *',
  $$ delete from public.ki_nutzung where erstellt < now() - interval '2 days' $$
);

-- ------------------------------------------------------------------
-- Drei Abfragen zum Nachsehen — jede einzeln im SQL-Editor ausführen:
--
-- 1) Welche Aufträge gibt es?
--    select jobid, jobname, schedule, command, active
--      from cron.job
--     order by jobid;
--
-- 2) Wie sind die letzten fünf Läufe ausgegangen?
--    (status „succeeded" = geklappt, „failed" = schiefgegangen,
--    „running" = läuft gerade)
--    select j.jobname, r.runid, r.status, r.start_time, r.end_time
--      from cron.job_run_details r
--      join cron.job j on j.jobid = r.jobid
--     order by r.start_time desc
--     limit 5;
--
-- 3) Wie entfernt man den Auftrag wieder?
--    select cron.unschedule('ki-nutzung-aufraeumen');
--    (Die Tabelle ki_nutzung bleibt dabei bestehen — nur der
--    Nacht-Auftrag wird abgemeldet.)
-- ------------------------------------------------------------------
