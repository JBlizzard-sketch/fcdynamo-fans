
-- SEED FIXTURES
INSERT INTO public.fixtures (match_number, date, time, home_team, away_team, competition, venue, score, pen_score, note, status) VALUES
(1, '2026-02-07', '3:00 PM', 'FC Dynamo', 'Kibera Black Stars', 'Mozzart Bet Cup R64', 'Mkapa Stadium', '2-2', '4-3', 'Won on penalties! Machisu saved 2 incl. Panenka', 'completed'),
(2, '2026-01-25', '3:00 PM', 'FC Dynamo', 'Dandora Youth', 'FKF Div One Zone B', 'Mkapa Stadium', '2-1', NULL, NULL, 'completed'),
(3, '2026-01-18', '3:00 PM', 'Marafiki FC', 'FC Dynamo', 'FKF Div One Zone B', 'Away', '0-1', NULL, NULL, 'completed'),
(4, '2026-01-11', '3:00 PM', 'FC Dynamo', 'Ruiru Hotstars', 'FKF Div One Zone B', 'Mkapa Stadium', '1-0', NULL, NULL, 'completed'),
(5, '2025-12-15', '3:00 PM', 'FC Dynamo', 'Bandari Youth', 'FKF Div One Zone B', 'Mkapa Stadium', '1-1', NULL, NULL, 'completed'),
(6, '2025-12-08', '3:00 PM', 'Kariobangi Legends Youth', 'FC Dynamo', 'FKF Div One Zone B', 'Away', '0-3', NULL, 'Awarded (match abandoned)', 'completed'),
(7, '2025-11-24', '3:00 PM', 'FC Dynamo', 'Dummen Orange', 'FKF Div One Zone B', 'Mkapa Stadium', '3-0', NULL, NULL, 'completed'),
(8, '2025-11-10', '3:00 PM', 'Kenya Navy FC', 'FC Dynamo', 'FKF Div One Zone B', 'NYS Ground B', '0-0', NULL, NULL, 'completed'),
(9, '2025-10-27', '3:00 PM', 'FC Dynamo', 'Mombasa Stars', 'FKF Div One Zone B', 'Mkapa Stadium', '2-1', NULL, NULL, 'completed'),
(10, '2025-10-20', '3:00 PM', 'FC Dynamo', 'AFC Leopards Youth', 'Mashujaa Day Cup Final', 'Ithookwe Stadium', '1-0', NULL, NULL, 'completed'),
(11, '2025-10-05', '3:00 PM', 'Ishiara FC', 'FC Dynamo', 'FKF Div One Zone B', 'Away', '0-2', NULL, NULL, 'completed'),
(12, '2025-09-21', '3:00 PM', 'FC Dynamo', 'Githunguri Seniors', 'FKF Div One Zone B', 'Mkapa Stadium', '1-0', NULL, NULL, 'completed'),
(13, '2025-09-07', '3:00 PM', 'Sango Sportiff', 'FC Dynamo', 'FKF Div One Zone B', 'Away', '1-1', NULL, NULL, 'completed'),
(14, '2025-08-24', '3:00 PM', 'FC Dynamo', 'Segera FC', 'FKF Div One Zone B', 'Mkapa Stadium', '3-2', NULL, NULL, 'completed'),
(15, '2026-02-22', 'TBD', 'TBD', 'FC Dynamo', 'Mozzart Bet Cup R32', 'TBD', NULL, NULL, NULL, 'scheduled'),
(16, '2026-02-14', '3:00 PM', 'FC Dynamo', 'Police Youth', 'FKF Div One Zone B', 'Mkapa Stadium', NULL, NULL, NULL, 'scheduled'),
(17, '2026-02-28', '3:00 PM', 'Kibera Soccer', 'FC Dynamo', 'FKF Div One Zone B', 'Marist University', NULL, NULL, NULL, 'scheduled'),
(18, '2026-03-07', '3:00 PM', 'Githunguri Seniors', 'FC Dynamo', 'FKF Div One Zone B', 'Githunguri Stadium', NULL, NULL, NULL, 'scheduled'),
(19, '2026-03-14', '3:00 PM', 'FC Dynamo', 'Sango Sportiff', 'FKF Div One Zone B', 'Mkapa Stadium', NULL, NULL, NULL, 'scheduled'),
(20, '2026-03-21', '3:00 PM', 'Kangemi AllStars', 'FC Dynamo', 'FKF Div One Zone B', 'BP Kawangware', NULL, NULL, NULL, 'scheduled'),
(21, '2026-04-05', '3:00 PM', 'FC Dynamo', 'Ishiara FC', 'FKF Div One Zone B', 'Mkapa Stadium', NULL, NULL, NULL, 'scheduled'),
(22, '2026-04-12', '3:00 PM', 'Mombasa Stars', 'FC Dynamo', 'FKF Div One Zone B', 'Serani Sports Club', NULL, NULL, NULL, 'scheduled'),
(23, '2026-04-26', '3:00 PM', 'FC Dynamo', 'Kariobangi Legends Youth', 'FKF Div One Zone B', 'Mkapa Stadium', NULL, NULL, NULL, 'scheduled'),
(24, '2026-05-03', '3:00 PM', 'Ruiru Hotstars', 'FC Dynamo', 'FKF Div One Zone B', 'Ruiru Stadium', NULL, NULL, NULL, 'scheduled'),
(25, '2026-05-17', '3:00 PM', 'Dummen Orange', 'FC Dynamo', 'FKF Div One Zone B', 'De Orange Stadium', NULL, NULL, NULL, 'scheduled'),
(26, '2026-05-24', '3:00 PM', 'FC Dynamo', 'Segera FC', 'FKF Div One Zone B', 'Mkapa Stadium', NULL, NULL, NULL, 'scheduled'),
(27, '2026-05-31', '3:00 PM', 'Marafiki FC', 'FC Dynamo', 'FKF Div One Zone B', 'Kabiruini Showgrounds, Nyeri', NULL, NULL, NULL, 'scheduled'),
(28, '2026-06-07', '3:00 PM', 'FC Dynamo', 'Bandari Youth', 'FKF Div One Zone B', 'Mkapa Stadium', NULL, NULL, NULL, 'scheduled'),
(29, '2026-06-13', '3:00 PM', 'Kenya Navy FC', 'FC Dynamo', 'FKF Div One Zone B', 'NYS Ground B', NULL, NULL, NULL, 'scheduled'),
(30, '2026-06-20', '3:00 PM', 'FC Dynamo', 'Dandora Youth', 'FKF Div One Zone B', 'Mkapa Stadium', NULL, NULL, NULL, 'scheduled'),
(40, '2024-06-15', '3:00 PM', 'FC Dynamo', 'Bumbani Stars FC', 'Div Two Playoff', 'Kitui Stadium', '4-1', NULL, NULL, 'completed');

-- SEED MATCH REPORTS (link to fixtures by match_number)
INSERT INTO public.match_reports (fixture_id, headline, narrative, key_events, fan_reaction, badges, image)
SELECT f.id, 'Epic Cup Thriller! Dynamo Win on Penalties!',
'A packed Mkapa Stadium witnessed an unforgettable Mozzart Bet Cup clash! Kibera Black Stars took the lead before Dynamo showed their Winning Mentality, clawing back to 2-2. In the shootout, Machisu saved two penalties including a Panenka! Dynamo advanced to Round of 32.',
'[{"minute":"23''","event":"Wellington Ochieng scores for Kibera (0-1)"},{"minute":"41''","event":"Bockins Adeya doubles lead (0-2)"},{"minute":"55''","event":"FC Dynamo pull one back (1-2)","highlight":true},{"minute":"78''","event":"EQUALIZER! (2-2)","highlight":true},{"minute":"90''","event":"Full-time: 2-2. Penalties!"},{"minute":"PEN","event":"Machisu saves 1st penalty!","highlight":true},{"minute":"PEN","event":"Machisu denies PANENKA!","highlight":true},{"minute":"PEN","event":"DYNAMO WIN 4-3 ON PENS!","highlight":true}]'::jsonb,
'Ushindi mkubwa! Machisu ni kama ukuta!',
ARRAY['Pens Hero: Machisu', 'Cup Thriller', 'Round of 32'],
'https://res.cloudinary.com/dbwfwuctp/image/upload/machisu2_icqeqq.jpg'
FROM public.fixtures f WHERE f.match_number = 1;

INSERT INTO public.match_reports (fixture_id, headline, narrative, key_events, fan_reaction, badges, image)
SELECT f.id, 'MASHUJAA CUP GLORY!',
'FC Dynamo claimed the Mashujaa Day Cup with a 1-0 victory over AFC Leopards Youth. Enoch Ouma converted a 5th-minute penalty. KSh 500,000 prize money!',
'[{"minute":"5''","event":"PENALTY! Enoch Ouma converts! (1-0)","highlight":true},{"minute":"35''","event":"AFC Leopards Youth hit the post"},{"minute":"70''","event":"Churchill clears off the line"},{"minute":"90''","event":"FULL TIME! DYNAMO WIN!","highlight":true}]'::jsonb,
'Kitui Pride! Enoch Ouma ni shujaa wetu!',
ARRAY['Cup Winners', 'KSh 500K Prize'],
'https://res.cloudinary.com/dbwfwuctp/image/upload/dynamocert_tqzjol.jpg'
FROM public.fixtures f WHERE f.match_number = 10;

INSERT INTO public.match_reports (fixture_id, headline, narrative, key_events, fan_reaction, badges, image)
SELECT f.id, 'PROMOTION SECURED! 4-1 Rout!',
'Dynamo completed their 78-point Division Two campaign with a 4-1 victory. Agogo''s injury-time strike sealed it. Promotion to Division One secured!',
'[{"minute":"12''","event":"Dynamo open scoring (1-0)","highlight":true},{"minute":"28''","event":"Bumbani equalise (1-1)"},{"minute":"52''","event":"Dynamo retake lead (2-1)","highlight":true},{"minute":"71''","event":"Third goal! (3-1)","highlight":true},{"minute":"90+3''","event":"AGOGO! Injury-time! (4-1)","highlight":true}]'::jsonb,
'Agogo! Agogo! Tunapanda Division One!',
ARRAY['Div Two Champions', '78 Points', 'Agogo Hero'],
'https://res.cloudinary.com/dbwfwuctp/image/upload/mkapafans_rdh4pf.jpg'
FROM public.fixtures f WHERE f.match_number = 40;

INSERT INTO public.match_reports (fixture_id, headline, narrative, key_events, fan_reaction, badges)
SELECT f.id, 'Solid Point on the Road',
'Hard-earned draw against Bandari Youth. Defence stood firm in a balanced encounter.',
'[{"minute":"34''","event":"Bandari Youth take the lead (0-1)"},{"minute":"62''","event":"Dynamo equalize (1-1)","highlight":true}]'::jsonb,
'Tumeshinda point muhimu!',
ARRAY['Unbeaten Run']
FROM public.fixtures f WHERE f.match_number = 5;

INSERT INTO public.match_reports (fixture_id, headline, narrative, key_events, fan_reaction, badges)
SELECT f.id, 'Justice Served! FKF Awards Full Points',
'FC Dynamo were awarded 3-0 after the match was abandoned in the 78th minute due to fan invasion. Dynamo had been dominant.',
'[{"minute":"15''","event":"Enoch Ouma opens scoring","highlight":true},{"minute":"45''","event":"Dominant first half, 2-0 at break"},{"minute":"78''","event":"Match abandoned - fan invasion","highlight":true},{"minute":"FKF","event":"Dynamo awarded 3-0 win","highlight":true}]'::jsonb,
'Haki imetendeka! Dynamo walikuwa bora!',
ARRAY['Awarded Win', '3rd Place Secured']
FROM public.fixtures f WHERE f.match_number = 6;
