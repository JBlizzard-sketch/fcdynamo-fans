
-- ================================================
-- UPDATE STANDINGS (Matchday 17, kenyafootballdata.com, updated Mar 2 2026)
-- ================================================
DELETE FROM standings;

INSERT INTO standings (team, position, played, won, drawn, lost, goals_for, goals_against, season, zone) VALUES
('Kibera Soccer',              1, 17, 11, 3, 3, 28, 11, '2025/26', 'Zone B'),
('Kariobangi Legends Youth',   2, 17,  8, 6, 3, 29, 13, '2025/26', 'Zone B'),
('FC Dynamo',                  3, 17,  8, 6, 3, 28, 15, '2025/26', 'Zone B'),
('Mombasa Stars',              4, 17,  9, 3, 5, 22, 16, '2025/26', 'Zone B'),
('Kangemi AllStars',           5, 16,  9, 2, 5, 15,  9, '2025/26', 'Zone B'),
('Bandari Youth',              6, 17,  7, 6, 4, 22, 11, '2025/26', 'Zone B'),
('Police Youth',               7, 17,  7, 5, 5, 23, 19, '2025/26', 'Zone B'),
('Ruiru Hotstars',             8, 17,  7, 4, 6, 18, 15, '2025/26', 'Zone B'),
('Sango Sportiff',             9, 17,  7, 4, 6, 14, 17, '2025/26', 'Zone B'),
('Githunguri Seniors',        10, 17,  6, 4, 7, 11, 14, '2025/26', 'Zone B'),
('Marafiki FC',               11, 16,  5, 6, 5, 17, 14, '2025/26', 'Zone B'),
('Kenya Navy FC',             12, 17,  4, 6, 7, 12, 16, '2025/26', 'Zone B'),
('Dandora Youth',             13, 17,  3, 5, 9, 14, 29, '2025/26', 'Zone B'),
('Segera FC',                 14, 17,  3, 5, 9, 20, 39, '2025/26', 'Zone B'),
('Ishiara FC',                15, 17,  2, 6, 9, 10, 22, '2025/26', 'Zone B'),
('Dummen Orange',             16, 17,  1, 5,11,  8, 31, '2025/26', 'Zone B');

-- ================================================
-- UPDATE FIXTURES
-- ================================================
UPDATE tickets SET fixture_id = NULL;
DELETE FROM fixtures;
DELETE FROM match_reports;

INSERT INTO fixtures (match_number, date, time, home_team, away_team, competition, venue, score, status, season) VALUES
(1,  '2025-10-26', '3:00 PM', 'Police Youth',             'FC Dynamo',               'FKF Div One Zone B', 'Away',                    '1-1', 'completed', '2025/26'),
(2,  '2025-11-02', '3:00 PM', 'FC Dynamo',                'Kibera Soccer',           'FKF Div One Zone B', 'Mpaka Stadium, Kitui',    '0-1', 'completed', '2025/26'),
(3,  '2025-11-09', '3:00 PM', 'FC Dynamo',                'Githunguri Seniors',      'FKF Div One Zone B', 'Mpaka Stadium, Kitui',    '1-1', 'completed', '2025/26'),
(4,  '2025-11-15', '3:00 PM', 'Sango Sportiff',           'FC Dynamo',               'FKF Div One Zone B', 'Away',                    '2-0', 'completed', '2025/26'),
(5,  '2025-11-23', '3:00 PM', 'FC Dynamo',                'Kangemi AllStars',        'FKF Div One Zone B', 'Mpaka Stadium, Kitui',    '1-0', 'completed', '2025/26'),
(6,  '2025-11-30', '3:00 PM', 'Ishiara FC',               'FC Dynamo',               'FKF Div One Zone B', 'Away',                    '0-0', 'completed', '2025/26'),
(7,  '2025-12-07', '3:00 PM', 'FC Dynamo',                'Mombasa Stars',           'FKF Div One Zone B', 'Mpaka Stadium, Kitui',    '2-0', 'completed', '2025/26'),
(8,  '2025-12-13', '3:00 PM', 'Kariobangi Legends Youth', 'FC Dynamo',               'FKF Div One Zone B', 'Away',                    '0-2', 'completed', '2025/26'),
(9,  '2025-12-17', '3:00 PM', 'FC Dynamo',                'Ruiru Hotstars',          'FKF Div One Zone B', 'Mpaka Stadium, Kitui',    '1-0', 'completed', '2025/26'),
(10, '2025-12-21', '3:00 PM', 'FC Dynamo',                'Dummen Orange',           'FKF Div One Zone B', 'Mpaka Stadium, Kitui',    '5-2', 'completed', '2025/26'),
(11, '2026-01-10', '3:00 PM', 'FC Dynamo',                'Segera FC',               'FKF Div One Zone B', 'Mpaka Stadium, Kitui',    '2-3', 'completed', '2025/26'),
(12, '2026-01-18', '3:00 PM', 'FC Dynamo',                'Marafiki FC',             'FKF Div One Zone B', 'Mpaka Stadium, Kitui',    '1-1', 'completed', '2025/26'),
(13, '2026-01-25', '3:00 PM', 'FC Dynamo',                'Bandari Youth',           'FKF Div One Zone B', 'Mpaka Stadium, Kitui',    '1-1', 'completed', '2025/26'),
(14, '2026-02-01', '3:00 PM', 'FC Dynamo',                'Kenya Navy FC',           'FKF Div One Zone B', 'Mpaka Stadium, Kitui',    '2-1', 'completed', '2025/26'),
(15, '2026-02-14', '3:00 PM', 'Dandora Youth',            'FC Dynamo',               'FKF Div One Zone B', 'Away',                    '0-3', 'completed', '2025/26'),
(16, '2026-02-22', '3:00 PM', 'FC Dynamo',                'Police Youth',            'FKF Div One Zone B', 'Mpaka Stadium, Kitui',    '4-0', 'completed', '2025/26'),
(17, '2026-03-01', '3:00 PM', 'FC Dynamo',                'Kibera Soccer',           'FKF Div One Zone B', 'Mpaka Stadium, Kitui',    '2-2', 'completed', '2025/26');

INSERT INTO fixtures (match_number, date, time, home_team, away_team, competition, venue, status, season) VALUES
(18, '2026-03-07', '3:00 PM', 'Githunguri Seniors',       'FC Dynamo',               'FKF Div One Zone B', 'Githunguri Stadium',         'scheduled', '2025/26'),
(19, '2026-03-14', '3:00 PM', 'FC Dynamo',                'Sango Sportiff',          'FKF Div One Zone B', 'Mpaka Stadium, Kitui',       'scheduled', '2025/26'),
(20, '2026-03-21', '3:00 PM', 'Kangemi AllStars',         'FC Dynamo',               'FKF Div One Zone B', 'BP Kawangware, Nairobi',     'scheduled', '2025/26'),
(21, '2026-04-05', '3:00 PM', 'FC Dynamo',                'Ishiara FC',              'FKF Div One Zone B', 'Mpaka Stadium, Kitui',       'scheduled', '2025/26'),
(22, '2026-04-12', '3:00 PM', 'Mombasa Stars',            'FC Dynamo',               'FKF Div One Zone B', 'Serani Sports Club',         'scheduled', '2025/26'),
(23, '2026-04-26', '3:00 PM', 'FC Dynamo',                'Kariobangi Legends Youth','FKF Div One Zone B', 'Mpaka Stadium, Kitui',       'scheduled', '2025/26'),
(24, '2026-05-03', '3:00 PM', 'Ruiru Hotstars',           'FC Dynamo',               'FKF Div One Zone B', 'Ruiru Stadium',              'scheduled', '2025/26'),
(25, '2026-05-17', '3:00 PM', 'Dummen Orange',            'FC Dynamo',               'FKF Div One Zone B', 'De Orange Stadium',          'scheduled', '2025/26'),
(26, '2026-05-24', '3:00 PM', 'FC Dynamo',                'Segera FC',               'FKF Div One Zone B', 'Mpaka Stadium, Kitui',       'scheduled', '2025/26'),
(27, '2026-05-31', '3:00 PM', 'Marafiki FC',              'FC Dynamo',               'FKF Div One Zone B', 'Kabiruini Showgrounds, Nyeri','scheduled', '2025/26'),
(28, '2026-06-07', '3:00 PM', 'FC Dynamo',                'Bandari Youth',           'FKF Div One Zone B', 'Mpaka Stadium, Kitui',       'scheduled', '2025/26'),
(29, '2026-06-13', '3:00 PM', 'Kenya Navy FC',            'FC Dynamo',               'FKF Div One Zone B', 'NYS Ground B',               'scheduled', '2025/26'),
(30, '2026-06-20', '3:00 PM', 'FC Dynamo',                'Dandora Youth',           'FKF Div One Zone B', 'Mpaka Stadium, Kitui',       'scheduled', '2025/26');

INSERT INTO fixtures (match_number, date, time, home_team, away_team, competition, venue, score, pen_score, note, status, season) VALUES
(31, '2026-02-07', '3:00 PM', 'FC Dynamo', 'Kibera Black Stars', 'Mozzart Bet Cup R64', 'Mpaka Stadium, Kitui', '2-2', '4-3', 'Won on penalties! Machisu saved 2 incl. Panenka', 'completed', '2025/26');

INSERT INTO fixtures (match_number, date, time, home_team, away_team, competition, venue, status, season, note) VALUES
(32, '2026-03-15', 'TBD', 'TBD', 'FC Dynamo', 'Mozzart Bet Cup R32', 'TBD', 'scheduled', '2025/26', 'Round of 32 draw pending');

-- UPDATE NEWS
UPDATE news SET excerpt = 'With 30 points from 17 games, FC Dynamo sit 3rd in FKF Division One Zone B — level on points with 2nd-placed Kariobangi Legends Youth.'
WHERE title LIKE '%Rise to 3rd%';
