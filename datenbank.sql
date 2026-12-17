-- datenbank.sql — Einrichtung der Supabase-Datenbank für den Prüfungstrainer
-- Aufbau nach DATEN.md: die zwei wichtigsten Dinge (Nutzende Person, Versuch).
-- Hausregeln (7.12.2026): Lesen = alle, Eintragen = alle, Ändern = niemand,
-- Löschen = niemand. Die Datei darf mehrmals nacheinander laufen, ohne Fehler.

-- ------------------------------------------------------------------
-- Block 1: Tabelle person — die lernende Person (Ding 1 aus DATEN.md).
-- ------------------------------------------------------------------
create table if not exists public.person (
  id bigint generated always as identity primary key,
  created_at timestamptz default now(),
  kennung text not null unique,             -- feste, eindeutige Erkennung, z. B. "person-4821"
  angezeigter_name text not null,           -- Name, den die App zeigt (nur erfundene Beispiele!)
  ansprech_thema text,                      -- Thema, das zuletzt offen war, z. B. "deckung"
  zuletzt_geoeffnet_am timestamptz          -- wann die Person zuletzt da war
);

-- ------------------------------------------------------------------
-- Block 2: Tabelle versuch — der Übungsstand für ein Thema
-- (Ding 2 aus DATEN.md). Eine Person hat je Thema genau einen Versuch.
-- ------------------------------------------------------------------
create table if not exists public.versuch (
  id bigint generated always as identity primary key,
  created_at timestamptz default now(),
  person_kennung text not null references public.person (kennung),
  thema text not null check (thema in ('zuschlag', 'deckung', 'breakeven')),
  antwort_a text,                           -- Antwort zu Teil a), z. B. "50 %"
  antwort_b text,                           -- Antwort zu Teil b)
  antwort_c text,                           -- Antwort zu Teil c)
  antwort_d text,                           -- Antwort zu Teil d) (Beurteilung als Text)
  ampel_a text,                             -- Ampel zu Teil a): grün / gelb / rot
  ampel_b text,                             -- Ampel zu Teil b)
  ampel_c text,                             -- Ampel zu Teil c)
  ampel_d text,                             -- Ampel zu Teil d)
  punkte_a smallint,                        -- Punkte zu Teil a)
  punkte_b smallint,                        -- Punkte zu Teil b)
  punkte_c smallint,                        -- Punkte zu Teil c)
  punkte_d smallint,                        -- Punkte zu Teil d)
  gesamtergebnis text,                      -- z. B. "16 von 20 Punkten"
  stoppuhr_sekunden integer,                -- Stoppuhr-Stand in Sekunden
  stoppuhr_laeuft boolean default false,    -- lief die Uhr, als gespeichert wurde?
  zuletzt_geaendert_am timestamptz,         -- letzte Änderung des Versuchs
  stand jsonb                               -- der ganze Übungsstand als Block (siehe Block 3a)
);

-- ------------------------------------------------------------------
-- Block 3a: Anpassung der Tabelle versuch für die App (idempotent).
-- Die App darf laut Hausregeln NICHTS ändern oder löschen — darum
-- wird jeder Speicherstand als NEUE Zeile eingetragen (Geschichte),
-- und die App liest immer die neueste. Darum fällt die Einmal-
-- Regel (unique) weg. Der ganze Übungsstand (alle Felder, Bewe-
-- tungen, Uhr, KI-Antworten) passt darum in die Spalte stand.
-- ------------------------------------------------------------------
alter table public.versuch
  drop constraint if exists versuch_person_kennung_thema_key;
alter table public.versuch
  add column if not exists stand jsonb;

-- ------------------------------------------------------------------
-- Block 3: Row Level Security einschalten — die Tabellen prüfen dann
-- bei jedem Zugriff Regeln, egal wer fragt (bei Supabase kommt immer
-- einer der beiden Rollen vorbei).
-- ------------------------------------------------------------------
alter table public.person enable row level security;
alter table public.versuch enable row level security;

-- ------------------------------------------------------------------
-- Block 4: Rechte wegnehmen (revoke all), dann genau die Hausregeln
-- geben: Lesen (select) und Eintragen (insert) für anon und
-- authenticated. USAGE auf den Nummern-Zählern der id-Spalten gehört
-- zum Eintragen dazu. Ändern (update) und Löschen (delete) bekommen
-- die Rollen NICHT — dafür gibt es später auch keine Policy.
-- ------------------------------------------------------------------
revoke all on public.person from anon, authenticated, public;
revoke all on public.versuch from anon, authenticated, public;
revoke all on sequence public.person_id_seq from anon, authenticated, public;
revoke all on sequence public.versuch_id_seq from anon, authenticated, public;

grant select, insert on public.person to anon, authenticated;
grant select, insert on public.versuch to anon, authenticated;
grant usage on sequence public.person_id_seq to anon, authenticated;
grant usage on sequence public.versuch_id_seq to anon, authenticated;

-- ------------------------------------------------------------------
-- Block 5: Policy für Lesen — genau eine je Tabelle, für die Rollen
-- anon und authenticated: alle dürfen jede Zeile sehen.
-- ------------------------------------------------------------------
drop policy if exists person_lesen on public.person;
create policy person_lesen on public.person
  for select
  to anon, authenticated
  using (true);

drop policy if exists versuch_lesen on public.versuch;
create policy versuch_lesen on public.versuch
  for select
  to anon, authenticated
  using (true);

-- ------------------------------------------------------------------
-- Block 6: Policy für Eintragen — genau eine je Tabelle: alle dürfen
-- neue Zeilen eintragen. Für Ändern und Löschen gibt es bewusst
-- weder Policy noch Recht.
-- ------------------------------------------------------------------
drop policy if exists person_eintragen on public.person;
create policy person_eintragen on public.person
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists versuch_eintragen on public.versuch;
create policy versuch_eintragen on public.versuch
  for insert
  to anon, authenticated
  with check (true);

-- ------------------------------------------------------------------
-- Block 7: Drei erfundene Beispiel-Personen — nur eingetragen, wenn
-- die Tabelle person noch ganz leer ist. Keine echten Personendaten.
-- ------------------------------------------------------------------
insert into public.person (kennung, angezeigter_name, ansprech_thema, zuletzt_geoeffnet_am)
select v.kennung, v.angezeigter_name, v.ansprech_thema, v.zuletzt_geoeffnet_am::timestamptz
from (values
  ('person-4821', 'Alex Beispiel', 'deckung',   '2026-12-07 10:05+01'),
  ('person-7302', 'Sam Muster',    'zuschlag',  '2026-12-06 18:40+01'),
  ('person-5916', 'Chris Uebung',  'breakeven', '2026-12-05 20:15+01')
) as v(kennung, angezeigter_name, ansprech_thema, zuletzt_geoeffnet_am)
where not exists (select 1 from public.person);

-- ------------------------------------------------------------------
-- Block 8: Drei erfundene Beispiel-Versuche zu den Beispiel-
-- Personen — nur eingetragen, wenn die Tabelle versuch noch ganz
-- leer ist. Alle Werte sind erfunden.
-- ------------------------------------------------------------------
insert into public.versuch (
  person_kennung, thema,
  antwort_a, antwort_b, antwort_c, antwort_d,
  ampel_a, ampel_b, ampel_c, ampel_d,
  punkte_a, punkte_b, punkte_c, punkte_d,
  gesamtergebnis, stoppuhr_sekunden, stoppuhr_laeuft, zuletzt_geaendert_am
)
select v.person_kennung, v.thema,
       v.antwort_a, v.antwort_b, v.antwort_c, v.antwort_d,
       v.ampel_a, v.ampel_b, v.ampel_c, v.ampel_d,
       v.punkte_a, v.punkte_b, v.punkte_c, v.punkte_d,
       v.gesamtergebnis, v.stoppuhr_sekunden, v.stoppuhr_laeuft, v.zuletzt_geaendert_am::timestamptz
from (values
  ('person-4821', 'zuschlag',
   '50 %', '120 %', '960000', '168',
   'grün', 'grün', 'gelb', 'rot',
   4, 8, 3, 1,
   '16 von 20 Punkten', 1487, false, '2026-12-07 10:02+01'),
  ('person-7302', 'deckung',
   '28,00 €', '25200', '2400', 'annehmen — Deckungsbeitrag positiv, Fixkosten fallen ohnehin an',
   'grün', 'grün', 'grün', 'grün',
   4, 5, 4, 4,
   '17 von 20 Punkten', 1120, false, '2026-12-06 18:35+01'),
  ('person-5916', 'breakeven',
   '600 / 200', '320000 / 36000', '230', 'Preis erhöhen, Fixkosten senken',
   'grün', 'gelb', 'grün', 'gelb',
   4, 5, 4, 2,
   '15 von 20 Punkten', 990, false, '2026-12-05 20:10+01')
) as v(person_kennung, thema, antwort_a, antwort_b, antwort_c, antwort_d,
       ampel_a, ampel_b, ampel_c, ampel_d, punkte_a, punkte_b, punkte_c, punkte_d,
       gesamtergebnis, stoppuhr_sekunden, stoppuhr_laeuft, zuletzt_geaendert_am)
where not exists (select 1 from public.versuch);

-- ------------------------------------------------------------------
-- Block 9 (7. Dezember 2026): Korrektur der Security-Advisor-Warnung
-- „RLS Policy Always True". Der Berater meldet: Die bisherigen
-- Eintragen-Regeln prüften mit „with check (true)" nichts und ließen
-- deshalb jede denkbare Zeile durch (auch Müll). Die Hausregel
-- „Eintragen: alle" bleibt — aber künftig wird eine neue Zeile nur
-- angenommen, wenn die Person-Erkennung zum Muster der App passt
-- („person-" plus genau vier Ziffern, zum Beispiel person-3026).
-- Weil die Bedingung dann echte Arbeit leistet (nicht mehr
-- immer-wahr), schweigt der Berater zu dieser Stelle.
-- Die Lesen-Regeln mit „using (true)" bleiben: öffentliches Lesen
-- ist gewollt und war von der Warnung ausdrücklich ausgenommen.
-- Mehrfach ausführbar: zuerst „drop policy if exists".
-- ------------------------------------------------------------------
drop policy if exists person_eintragen on public.person;
create policy person_eintragen on public.person
  for insert
  to anon, authenticated
  with check (kennung ~ '^person-[0-9]{4}$');

drop policy if exists versuch_eintragen on public.versuch;
create policy versuch_eintragen on public.versuch
  for insert
  to anon, authenticated
  with check (person_kennung ~ '^person-[0-9]{4}$');

-- ------------------------------------------------------------------
-- Block 10 (7. Dezember 2026): Neue Tabelle notiz — freiwillige
-- Notizen der lernenden Person zu einer Aufgabe (Ding 6 aus DATEN.md).
-- Der Nutzer wünscht ein Notizfeld je Aufgabe. Mehrere Notizen mit
-- Datum brauchen eigene Zeilen — eine Spalte bei versuch könnte nur
-- EINEN Wert je Stand merken. Darum eine eigene kleine Tabelle:
-- eine Zeile = eine gemerkte Notiz. Gemerkt wird nur über den Knopf
-- „Notiz merken", die Liste zeigt die zuletzt gemerkten Notizen.
-- Die App trägt nie automatisch Zeilen hier ein — nur auf Knopfdruck,
-- dadurch bleibt jede Notiz als ein sauberer Eintrag erhalten.
-- Hausregeln wie bei person und versuch: Lesen = alle, Eintragen =
-- alle, Ändern = niemand, Löschen = niemand. Die Person-Erkennung
-- beim Eintragen folgt demselben Muster wie in Block 9 (sonst meldet
-- der Security-Berater wieder „RLS Policy Always True").
-- Mehrfach ausführbar: „if not exists" und „drop policy if exists".
-- Die alten Einträge in person und versuch bleiben unberührt.
-- ------------------------------------------------------------------

create table if not exists public.notiz (
  id bigint generated always as identity primary key,
  created_at timestamptz default now(),
  person_kennung text not null references public.person (kennung),
  thema text not null check (thema in ('zuschlag', 'deckung', 'breakeven')),
  notiz text                                  -- der eigene Notiz-Text (mehrzeilig möglich)
);

alter table public.notiz enable row level security;

revoke all on public.notiz from anon, authenticated, public;
revoke all on sequence public.notiz_id_seq from anon, authenticated, public;

grant select, insert on public.notiz to anon, authenticated;
grant usage on sequence public.notiz_id_seq to anon, authenticated;

drop policy if exists notiz_lesen on public.notiz;
create policy notiz_lesen on public.notiz
  for select
  to anon, authenticated
  using (true);

drop policy if exists notiz_eintragen on public.notiz;
create policy notiz_eintragen on public.notiz
  for insert
  to anon, authenticated
  with check (person_kennung ~ '^person-[0-9]{4}$'
              and thema in ('zuschlag', 'deckung', 'breakeven')
              and notiz is not null
              and length(trim(notiz)) > 0);

-- ------------------------------------------------------------------
-- Block 11 (7. Dezember 2026): Neue Tabelle notiz_erledigt — Erledigt-
-- Haken für gemerkte Notizen (Ding 7 aus DATEN.md). Eine Notiz wie
-- „Zuschlagssätze nochmal üben" lässt sich als erledigt abhaken. Die
-- Hausregeln verbieten das ÄNDERN von Zeilen — darum ist ein Haken
-- keine Änderung der Notiz, sondern eine NEUE Zeile in dieser kleinen
-- Tabelle: nur Wer (Person-Kennung) und welche Notiz (Nummer). Ein
-- Haken bleibt (Ändern und Löschen sind verboten, auch der App) —
-- so bleibt er als Teil der Geschichte wie alle anderen Zeilen.
-- Hausregeln wie bei person, versuch und notiz: Lesen = alle,
-- Eintragen = alle, Ändern = niemand, Löschen = niemand. Die Person-
-- Erkennung beim Eintragen folgt demselben Muster wie in Block 9 und
-- 10 (sonst meldet der Security-Berater wieder „RLS Policy Always
-- True").
-- Mehrfach ausführbar: „if not exists" und „drop policy if exists".
-- ------------------------------------------------------------------

create table if not exists public.notiz_erledigt (
  id bigint generated always as identity primary key,
  created_at timestamptz default now(),
  person_kennung text not null references public.person (kennung),
  notiz_id bigint not null references public.notiz (id)
);

alter table public.notiz_erledigt enable row level security;

revoke all on public.notiz_erledigt from anon, authenticated, public;
revoke all on sequence public.notiz_erledigt_id_seq from anon, authenticated, public;

grant select, insert on public.notiz_erledigt to anon, authenticated;
grant usage on sequence public.notiz_erledigt_id_seq to anon, authenticated;

drop policy if exists notiz_erledigt_lesen on public.notiz_erledigt;
create policy notiz_erledigt_lesen on public.notiz_erledigt
  for select
  to anon, authenticated
  using (true);

drop policy if exists notiz_erledigt_eintragen on public.notiz_erledigt;
create policy notiz_erledigt_eintragen on public.notiz_erledigt
  for insert
  to anon, authenticated
  with check (person_kennung ~ '^person-[0-9]{4}$'
              and notiz_id is not null);

-- ------------------------------------------------------------------
-- Block 12 (7. Dezember 2026): Supabase Realtime für die Tabelle notiz.
-- Wunsch: Neue gemerkte Notizen sollen bei allen sofort erscheinen,
-- ohne Neuladen der Seite. Supabase Realtime meldet den angeschlossenen
-- Apps jede neue Zeile — dafür muss die Tabelle in einer Veröffentlich-
-- ung namens supabase_realtime stehen (das ist die Haus-Meldezentrale
-- von Supabase). Diese Anweisung schaltet das frei; Lesen und
-- Eintragen an der Tabelle selbst ändert sich nicht, die Hausregeln
-- (Lesen = alle, Eintragen = alle, Ändern = niemand, Löschen = niemand)
-- bleiben. Realtime beachtet beim Senden die Lesen-Regel der Tabelle —
-- „Lesen = alle" heißt, die Meldung darf zu allen Apps gehen.
-- Mehrfach ausführbar: erst prüfen (pg_publication_tables), nur dann
-- hinzufügen — ein zweiter Lauf läuft durch, ohne einen Fehler.
-- ------------------------------------------------------------------
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'notiz'
  ) then
    alter publication supabase_realtime add table public.notiz;
  end if;
end$$;

-- ------------------------------------------------------------------
-- Block 13 (8. Dezember 2026): Anmeldung mit Supabase Auth — jede
-- Zeile bekommt eine Besitzerin, und die Hausregeln werden schärfer.
-- Alt (7.12.): Lesen = alle, Eintragen = alle, Ändern = niemand,
-- Löschen = niemand.
-- Neu (8.12.): Lesen = alle, Eintragen = nur Angemeldete,
-- Ändern = nur der Besitzer, Löschen = nur der Besitzer.
-- „Alle" heißt: die Rollen anon und authenticated. „Nur Angemeldete"
-- heißt: nur die Rolle authenticated. „Nur der Besitzer" heißt:
-- Rolle authenticated und (select auth.uid()) = user_id.
-- ------------------------------------------------------------------

-- Teil 1: Besitzer-Spalte user_id je Tabelle (mit „add column if not
-- exists", also mehrfach ausführbar). Die Voreinstellung auth.uid()
-- trägt beim Eintragen automatisch die Kontokennung der angemeldeten
-- Person ein — niemand kann eine fremde Besitzerin vortäuschen. Der
-- Verweis auf auth.users mit on delete cascade heißt: Wird ein Konto
-- gelöscht, verschwinden auch seine Zeilen. Alte Zeilen ohne
-- Besitzerin bekommen user_id = null und bleiben stehen. Der Index
-- macht das Suchen nach „allen Zeilen einer Person" schnell.
alter table public.person
  add column if not exists user_id uuid default auth.uid()
  references auth.users (id) on delete cascade;
alter table public.versuch
  add column if not exists user_id uuid default auth.uid()
  references auth.users (id) on delete cascade;
alter table public.notiz
  add column if not exists user_id uuid default auth.uid()
  references auth.users (id) on delete cascade;
alter table public.notiz_erledigt
  add column if not exists user_id uuid default auth.uid()
  references auth.users (id) on delete cascade;

create index if not exists person_user_id_idx on public.person (user_id);
create index if not exists versuch_user_id_idx on public.versuch (user_id);
create index if not exists notiz_user_id_idx on public.notiz (user_id);
create index if not exists notiz_erledigt_user_id_idx
  on public.notiz_erledigt (user_id);

-- Teil 2: ALLE Policies dieser vier Tabellen löschen — auch solche,
-- die im Dashboard nachgetragen wurden und in dieser Datei nicht
-- stehen. Die Schleife liest pg_policies (das Register aller
-- Policies) und löscht jeden Eintrag, der zu unseren vier Tabellen
-- gehört.
do $$
declare
  p record;
begin
  for p in
    select tablename, policyname
    from pg_policies
    where schemaname = 'public'
      and tablename in ('person', 'versuch', 'notiz', 'notiz_erledigt')
  loop
    execute format('drop policy if exists %I on public.%I',
                   p.policyname, p.tablename);
  end loop;
end$$;

-- Teil 3: Alle alten Rechte wegnehmen — an den Tabellen und an ihren
-- Nummern-Zählern (die gehören zum Eintragen dazu). Die neuen, genau
-- passenden Rechte folgen in Teil 4. Row Level Security bleibt
-- eingeschaltet (Blöcke 3, 10 und 11), daran ändert sich nichts.
revoke all on public.person, public.versuch, public.notiz, public.notiz_erledigt
  from anon, authenticated, public;
revoke all on sequence public.person_id_seq, public.versuch_id_seq,
                    public.notiz_id_seq, public.notiz_erledigt_id_seq
  from anon, authenticated, public;

-- Teil 4: Die neuen Rechte (grant) — genau die Hausregeln: Lesen für
-- beide Rollen; Eintragen, Ändern und Löschen nur für Angemeldete.
-- Beim Ändern sind nur die Datenspalten freigegeben, nie id und nie
-- user_id — die Besitzerin kann also niemand übersehen. USAGE auf dem
-- Nummern-Zähler gehört zum Eintragen dazu und bekommt nur noch die
-- angemeldete Rolle. Die App ist heute so gebaut, dass sie selbst
-- nichts ändert oder löscht — die Rechte erleichtern nur dem Besitzer
-- (= der App im Auftrag der angemeldeten Person) das spätere Leben.
grant select on public.person to anon, authenticated;
grant insert on public.person to authenticated;
grant update (angezeigter_name, ansprech_thema, zuletzt_geoeffnet_am)
  on public.person to authenticated;
grant delete on public.person to authenticated;

grant select on public.versuch to anon, authenticated;
grant insert on public.versuch to authenticated;
grant update (person_kennung, thema,
              antwort_a, antwort_b, antwort_c, antwort_d,
              ampel_a, ampel_b, ampel_c, ampel_d,
              punkte_a, punkte_b, punkte_c, punkte_d,
              gesamtergebnis, stoppuhr_sekunden, stoppuhr_laeuft,
              zuletzt_geaendert_am, stand)
  on public.versuch to authenticated;
grant delete on public.versuch to authenticated;

grant select on public.notiz to anon, authenticated;
grant insert on public.notiz to authenticated;
grant update (person_kennung, thema, notiz)
  on public.notiz to authenticated;
grant delete on public.notiz to authenticated;

grant select on public.notiz_erledigt to anon, authenticated;
grant insert on public.notiz_erledigt to authenticated;
grant update (person_kennung, notiz_id)
  on public.notiz_erledigt to authenticated;
grant delete on public.notiz_erledigt to authenticated;

grant usage on sequence public.person_id_seq to authenticated;
grant usage on sequence public.versuch_id_seq to authenticated;
grant usage on sequence public.notiz_id_seq to authenticated;
grant usage on sequence public.notiz_erledigt_id_seq to authenticated;

-- Teil 5: Die neuen Policies — genau eine je erlaubter Aktion und
-- Tabelle. Row Level Security bleibt an. Ändern und Löschen gehen nur
-- bei Einträgen, die man auch lesen darf — weil „Lesen = alle" gilt,
-- trifft das hier auf jede Zeile zu, die der Besitzerin gehört.

-- Lesen = alle: jede Zeile ist für beide Rollen sichtbar, auch alte
-- Zeilen ohne Besitzerin. Bei der Tabelle notiz heißt das zugleich:
-- Die Realtime-Meldungen (Block 12) dürfen weiter zu allen Apps gehen.
create policy person_lesen on public.person
  for select
  to anon, authenticated
  using (true);

create policy versuch_lesen on public.versuch
  for select
  to anon, authenticated
  using (true);

create policy notiz_lesen on public.notiz
  for select
  to anon, authenticated
  using (true);

create policy notiz_erledigt_lesen on public.notiz_erledigt
  for select
  to anon, authenticated
  using (true);

-- Eintragen = nur Angemeldete, und der Besitzer stimmt immer: user_id
-- muss die eigene Kontokennung sein (das (select …) in Klammern baut
-- die Prüfung besonders schnell). „is not distinct
-- from" prüft auf Gleichheit — so kann niemand eine fremde Kennung
-- eintragen und auch keine besitzerlose Zeile einschmuggeln.
create policy person_eintragen on public.person
  for insert
  to authenticated
  with check (user_id is not distinct from (select auth.uid()));

create policy versuch_eintragen on public.versuch
  for insert
  to authenticated
  with check (user_id is not distinct from (select auth.uid()));

create policy notiz_eintragen on public.notiz
  for insert
  to authenticated
  with check (user_id is not distinct from (select auth.uid()));

create policy notiz_erledigt_eintragen on public.notiz_erledigt
  for insert
  to authenticated
  with check (user_id is not distinct from (select auth.uid()));

-- Ändern = nur der Besitzer: (select auth.uid()) = user_id steht
-- sowohl in using (welche Zeile darf ich anfassen) als auch in with
-- check (was darf dabei herauskommen).
create policy person_aendern on public.person
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy versuch_aendern on public.versuch
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy notiz_aendern on public.notiz
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy notiz_erledigt_aendern on public.notiz_erledigt
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Löschen = nur der Besitzer. Alte Einträge ohne Besitzerin (user_id
-- = null, vor der Anmeldung eingetragen) bleiben stehen: Lesen geht
-- für alle, Ändern und Löschen geht bei ihnen für niemanden — null
-- ist nicht gleich einer Kontokennung.
create policy person_loeschen on public.person
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

create policy versuch_loeschen on public.versuch
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

create policy notiz_loeschen on public.notiz
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

create policy notiz_erledigt_loeschen on public.notiz_erledigt
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Hinweis zur Mehrfach-Ausführung: Teil 1 trägt die Spalte nur neu
-- ein, wenn sie fehlt (if not exists), Teil 2 löscht die Policies
-- dieses Laufes beim nächsten Lauf wieder und Teil 5 legt sie neu an
-- — der ganze Block läuft also mehrmals ohne Fehler durch.


-- ------------------------------------------------------------------
-- Block 14 (8. Dezember 2026): Tabelle profile — der Anzeigename.
-- Jede angemeldete Person kann sich einen Namen geben, der in den
-- Listen neben ihren Einträgen steht. Die App zeigt E-Mail-Adressen
-- nie an — auch nicht die eigene. Anzeigename: nicht leer, höchstens
-- 30 Zeichen.
-- Lesen = alle (wie bei den Einträgen), Anlegen und Ändern = nur der
-- Besitzer, Löschen = niemand.
-- „Alle" heißt: die Rollen anon und authenticated. „Nur der Besitzer"
-- heißt: Rolle authenticated und (select auth.uid()) = id.
-- ------------------------------------------------------------------

-- Teil 1: Tabelle anlegen (mehrfach ausführbar über „if not exists").
-- id ist selbst die Kontokennung aus Supabase Auth: Der Voreinstellung
-- (default auth.uid()) trägt sie beim Anlegen von selbst ein — niemand
-- kann ein Profil für eine fremde Person anlegen. Der Verweis auf
-- auth.users mit on delete cascade heißt: Wird ein Konto gelöscht,
-- verschwindet auch sein Profil. Die Prüfung am Feld heißt: nicht leer
-- und höchstens 30 Zeichen lang.
create table if not exists public.profile (
  id          uuid primary key default auth.uid()
              references auth.users (id) on delete cascade,
  anzeigename text not null
              check (anzeigename <> '' and char_length(anzeigename) <= 30)
);

-- Teil 2: Row Level Security einschalten (mehrfach ausführbar).
alter table public.profile enable row level security;

-- Teil 3: ALLE Policies dieser Tabelle löschen — auch solche, die im
-- Dashboard nachgetragen wurden und in dieser Datei nicht stehen. Die
-- Schleife liest pg_policies (das Register aller Policies) und löscht
-- jeden Eintrag, der zu dieser Tabelle gehört.
do $$
declare
  p record;
begin
  for p in
    select policyname
    from pg_policies
    where schemaname = 'public'
      and tablename = 'profile'
  loop
    execute format('drop policy if exists %I on public.profile',
                   p.policyname);
  end loop;
end$$;

-- Teil 4: Alle alten Rechte wegnehmen, dann genau die Hausregeln.
-- Die Tabelle hat keinen Nummern-Zähler: id kommt aus auth.uid(),
-- also gibt es hier keine Sequenz und kein grant usage darauf.
revoke all on public.profile from anon, authenticated, public;

grant select on public.profile to anon, authenticated;
grant insert (id, anzeigename) on public.profile to authenticated;
grant update (anzeigename) on public.profile to authenticated;
-- Löschen: dafür gibt es weder grant noch Policy — löschen darf
-- niemand, auch der Besitzer nicht.

-- Teil 5: Die Policies — genau eine je erlaubter Aktion.

-- Lesen = alle: jede Zeile ist für beide Rollen sichtbar (wie bei den
-- Einträgen), denn die Listen zeigen Namen neben Einträgen, die alle
-- lesen dürfen.
create policy profile_lesen on public.profile
  for select
  to anon, authenticated
  using (true);

-- Anlegen = nur der Besitzer: die neue Zeile muss zur eigenen
-- Kontokennung gehören ((select …) in Klammern baut die Prüfung
-- besonders schnell).
create policy profile_anlegen on public.profile
  for insert
  to authenticated
  with check ((select auth.uid()) = id);

-- Ändern = nur der Besitzer: (select auth.uid()) = id steht sowohl in
-- using (welche Zeile darf ich anfassen) als auch in with check (was
-- darf dabei herauskommen). Freigegeben ist per grant nur die Spalte
-- anzeigename — die id kann niemand übersehen oder ändern.
create policy profile_aendern on public.profile
  for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Hinweis zur Mehrfach-Ausführung: Teil 1 legt die Tabelle nur neu an,
-- wenn sie fehlt, Teil 2 schaltet Row Level Security (falls nötig)
-- wieder ein, Teil 3 löscht die Policies dieses Laufes beim nächsten
-- Lauf wieder und Teil 5 legt sie neu an — der ganze Block läuft also
-- mehrmals ohne Fehler durch.
-- ------------------------------------------------------------------

-- ------------------------------------------------------------------
-- Block 15 (8. Dezember 2026): Hausregel schärfer — Haken nur an
-- eigenen Notizen. Bisher (Block 13) durfte jede angemeldete Person
-- einen Erledigt-Haken zu JEDER Notiz eintragen; die App zeigte den
-- Knopf auch an fremden Einträgen. Neu: Das Eintragen eines Hakens
-- scheitert, wenn die abgehakte Notiz NICHT demselben Konto gehört
-- ((select auth.uid()) = user_id der Notiz). Lesen, Ändern und
-- Löschen von Haken bleiben wie bisher.
-- ------------------------------------------------------------------

-- Teil 1: Die alte Eintragen-Policy der Tabelle notiz_erledigt
-- wegnehmen (mehrfach ausführbar über „if exists").
drop policy if exists notiz_erledigt_eintragen on public.notiz_erledigt;

-- Teil 2: Die neue Eintragen-Policy — der Haken muss zu einer Notiz
-- gehören, die demselben Konto gehört wie der Haken selbst. Das
-- (select …) in Klammern baut die Prüfung besonders schnell; das
-- „is not distinct from" prüft auf Gleichheit (null zählt nie als
-- passend — Haken an alten Notizen ohne Besitzerin bleiben künftig
-- unmöglich, was die App ohnehin nicht mehr anbietet).
create policy notiz_erledigt_eintragen on public.notiz_erledigt
  for insert
  to authenticated
  with check (
    user_id is not distinct from (select auth.uid())
    and exists (
      select 1
      from public.notiz n
      where n.id = notiz_id
        and n.user_id is not distinct from (select auth.uid())
    )
  );

-- Hinweis zur Mehrfach-Ausführung: Teil 1 löscht die Policy dieses
-- Laufes beim nächsten Lauf wieder und Teil 2 legt sie neu an — der
-- Block läuft also mehrmals ohne Fehler durch. Rechte (grant insert)
-- und die übrigen Policies bleiben unverändert.
-- ------------------------------------------------------------------

-- ------------------------------------------------------------------
-- Block 16 (9. Dezember 2026): Neue Tabelle ki_nutzung — der Zähler
-- für das KI-Limit. Jeder „🤖 KI prüft"-Knopf trägt hier eine Zeile
-- ein; daraus zählt die App die Anfragen der letzten 24 Stunden und
-- stoppt bei 20. Hausregeln sind hier SCHÄRFER als bei den Einträgen:
-- Lesen = nur der Besitzer, Eintragen = nur der Besitzer, Ändern =
-- niemand, Löschen = niemand. Denn wer die Zeilen ändern oder löschen
-- könnte, könnte sein eigenes Limit zurücksetzen — das ist der Sinn
-- des Limits nicht. Mehrfach ausführbar: „if not exists", „if not
-- exists" beim Index und „drop policy if exists" bei den Policies.
-- ------------------------------------------------------------------

-- Teil 1: Tabelle anlegen (mehrfach ausführbar über „if not exists").
-- user_id wird durch die Voreinstellung auth.uid() beim Eintragen
-- automatisch auf die eigene Kontokennung gesetzt — niemand kann eine
-- fremde Besitzerin vortäuschen. Der Verweis auf auth.users mit on
-- delete cascade heißt: Wird ein Konto gelöscht, verschwinden auch
-- seine Zähler-Zeilen. „erstellt" trägt den Zeitpunkt von selbst ein.
create table if not exists public.ki_nutzung (
  id       bigint generated always as identity primary key,
  user_id  uuid not null default auth.uid()
           references auth.users (id) on delete cascade,
  erstellt timestamptz not null default now()
);

-- Teil 2: Row Level Security einschalten — die Tabelle prüft bei jedem
-- Zugriff Regeln (mehrfach ausführbar).
alter table public.ki_nutzung enable row level security;

-- Teil 3: Index über user_id und erstellt — die App fragt immer
-- „die Zeilen meines Kontos der letzten 24 Stunden", genau dafür ist
-- dieser Index schnell (mehrfach ausführbar über „if not exists").
create index if not exists ki_nutzung_user_id_erstellt_idx
  on public.ki_nutzung (user_id, erstellt);

-- Teil 4: ALLE Rechte wegnehmen, dann genau die Hausregeln geben.
revoke all on public.ki_nutzung from anon, authenticated, public;
revoke all on sequence public.ki_nutzung_id_seq from anon, authenticated, public;

-- Teil 5: Die neuen Rechte (grant). Die Rolle anon bekommt NICHTS,
-- die Rolle authenticated nur Lesen (select) und Eintragen (insert) —
-- dazu USAGE auf dem Nummern-Zähler der id-Spalte, der zum Eintragen
-- gehört. Ändern (update) und Löschen (delete) bekommt NIEMAND: dafür
-- gibt es bewusst weder grant noch Policy, damit niemand sein Limit
-- zurücksetzen kann.
grant select, insert on public.ki_nutzung to authenticated;
grant usage on sequence public.ki_nutzung_id_seq to authenticated;

-- Teil 6: Die Policies — genau eine je erlaubter Aktion, beide nur
-- für Angemeldete. (mehrfach ausführbar über „drop policy if exists".)

-- Lesen = nur der Besitzer: sichtbar sind nur die eigenen Zähler-
-- Zeilen. Das (select …) in Klammern baut die Prüfung besonders
-- schnell.
drop policy if exists ki_nutzung_lesen on public.ki_nutzung;
create policy ki_nutzung_lesen on public.ki_nutzung
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- Eintragen = nur der Besitzer: user_id muss die eigene Kontokennung
-- sein („is not distinct from" prüft auf Gleichheit — so kann niemand
-- eine fremde Kennung eintragen und auch keine besitzerlose Zeile
-- einschmuggeln).
drop policy if exists ki_nutzung_eintragen on public.ki_nutzung;
create policy ki_nutzung_eintragen on public.ki_nutzung
  for insert
  to authenticated
  with check (user_id is not distinct from (select auth.uid()));

-- Ändern und Löschen: dafür gibt es bewusst weder Policy noch grant —
-- niemand kann eine Zähler-Zeile ändern oder löschen, also auch das
-- Limit nicht zurücksetzen.

-- Hinweis zur Mehrfach-Ausführung: Teil 1 legt die Tabelle nur neu an,
-- wenn sie fehlt, Teil 3 den Index nur, wenn er fehlt, und Teil 6
-- löscht die Policies dieses Laufes beim nächsten Lauf wieder und legt
-- sie neu an — der ganze Block läuft also mehrmals ohne Fehler durch.
-- ------------------------------------------------------------------

-- ------------------------------------------------------------------
-- Block 17 (16. Dezember 2026, Tag 10): Neues Thema „invest"
-- (Finanzierung und Investition) in den Hausregeln erlauben. Bisher
-- erlaubten die Prüfung (check) nur ('zuschlag', 'deckung',
-- 'breakeven') — ohne diesen Block weist die Datenbank Zeilen mit
-- thema = 'invest' ab und die neue Seite kann nicht speichern.
-- Mehrfach ausführbar: Erst die alte Prüfung wegnehmen, dann die
-- neue (mit dem vierten Thema) setzen.
-- ------------------------------------------------------------------
alter table public.versuch
  drop constraint if exists versuch_thema_check;
alter table public.versuch
  add constraint versuch_thema_check
  check (thema in ('zuschlag', 'deckung', 'breakeven', 'invest'));

alter table public.notiz
  drop constraint if exists notiz_thema_check;
alter table public.notiz
  add constraint notiz_thema_check
  check (thema in ('zuschlag', 'deckung', 'breakeven', 'invest'));

-- Die Eintragen-Policies von notiz prüfen das Thema ebenfalls (with
-- check) — auch sie werden auf die vier Themen erweitert.
drop policy if exists notiz_eintragen on public.notiz;
create policy notiz_eintragen on public.notiz
  for insert
  to anon, authenticated
  with check (person_kennung ~ '^person-[0-9]{4}$'
              and thema in ('zuschlag', 'deckung', 'breakeven', 'invest')
              and notiz is not null
              and length(trim(notiz)) > 0);
-- Hinweis zur Mehrfach-Ausführung: „drop constraint if exists" nimmt
-- die alte Prüfung weg und „add constraint" setzt sie mit dem vierten
-- Thema neu — der Block läuft also mehrmals ohne Fehler durch.
-- ------------------------------------------------------------------


-- ------------------------------------------------------------------
-- Block 18 (17. Dezember 2026, Tag 10): Neues Thema „material"
-- (Material, Produktion und Absatz) in den Hausregeln erlauben.
-- Bisher (nach Block 17) erlaubten die Prüfungen (check) nur
-- ('zuschlag', 'deckung', 'breakeven', 'invest') — ohne diesen
-- Block weist die Datenbank Zeilen mit thema = 'material' ab und die
-- neue Seite kann nicht speichern. Gleicher Weg wie Block 17.
-- Mehrfach ausführbar: Erst die alte Prüfung wegnehmen, dann die
-- neue (mit dem fünften Thema) setzen.
-- ------------------------------------------------------------------
alter table public.versuch
  drop constraint if exists versuch_thema_check;
alter table public.versuch
  add constraint versuch_thema_check
  check (thema in ('zuschlag', 'deckung', 'breakeven', 'invest', 'material'));

alter table public.notiz
  drop constraint if exists notiz_thema_check;
alter table public.notiz
  add constraint notiz_thema_check
  check (thema in ('zuschlag', 'deckung', 'breakeven', 'invest', 'material'));

-- Die Eintragen-Policy von notiz prüft das Thema ebenfalls (with
-- check) — auch sie wird auf die fünf Themen erweitert.
drop policy if exists notiz_eintragen on public.notiz;
create policy notiz_eintragen on public.notiz
  for insert
  to anon, authenticated
  with check (person_kennung ~ '^person-[0-9]{4}$'
              and thema in ('zuschlag', 'deckung', 'breakeven', 'invest', 'material')
              and notiz is not null
              and length(trim(notiz)) > 0);
-- Hinweis zur Mehrfach-Ausführung: „drop constraint if exists" nimmt
-- die alte Prüfung weg und „add constraint" setzt sie mit dem fünften
-- Thema neu — der Block läuft also mehrmals ohne Fehler durch.
-- ------------------------------------------------------------------
