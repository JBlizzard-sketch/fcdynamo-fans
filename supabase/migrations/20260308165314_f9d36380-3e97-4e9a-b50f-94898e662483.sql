
-- SEED PLAYERS
INSERT INTO public.players (name, position, number, nationality, dob, height, bio, highlight, goals, assists, appearances, clean_sheets, badges, nickname, image, is_key_player) VALUES
('Enoch Ouma', 'Forward', 9, 'Kenyan', '~2000', '180cm', 'Dynamic attacker and decisive penalty taker. Top scorer and talisman.', 'Scored winning penalty vs AFC Leopards Youth in 2025 Mashujaa Cup final.', 7, 3, 18, 0, ARRAY['Mashujaa Cup Hero', 'Penalty Specialist', 'Talisman'], 'Enokoma', NULL, true),
('Isaac Agogo', 'Forward', 11, 'Kenyan', NULL, NULL, 'Fearless false 9. Club legend whose injury-time heroics sealed promotion.', 'Scored dramatic injury-time goal in 4-1 promotion playoff vs Bumbani Stars FC (2024).', 6, 2, 22, 0, ARRAY['Promotion Hero', 'Club Legend', 'False 9'], 'Agogo', NULL, true),
('Nzamalu Junior', 'Forward', 7, 'Kenyan', NULL, NULL, 'Exciting new signing from Kibwezi FC. Pace, dribbling, and creativity.', 'Signed from Kibwezi FC ahead of 2025/26 season.', 3, 5, 14, 0, ARRAY['New Signing', 'Rising Star', 'Speedster'], 'Nzamalulu', 'https://res.cloudinary.com/dbwfwuctp/image/upload/nzamaludp_lsogkf.jpg', true),
('Brian Machisu Shitendechele', 'Goalkeeper', 1, 'Kenyan', NULL, '185cm', 'Commanding goalkeeper and penalty shootout specialist.', 'Saved two penalties including a Panenka in 4-3 shootout win vs Kibera Black Stars.', 0, 0, 16, 5, ARRAY['Pens Hero', 'Shot Stopper', 'Feb 7 MOTM', 'Madagger'], 'Machisu / Madagger', 'https://res.cloudinary.com/dbwfwuctp/image/upload/machisu2_icqeqq.jpg', true),
('Kelvin Okaru', 'Forward', 14, 'Kenyan', NULL, NULL, 'Speedy winger. Also the team mascot Mr Sisuu!', 'Known as Balo for his Balotelli-like flair.', 4, 6, 16, 0, ARRAY['Speed Demon', 'Mr Sisuu', 'Fan Favorite'], 'Balo / Mr Sisuu', 'https://res.cloudinary.com/dbwfwuctp/image/upload/voke_tminpd.jpg', true),
('Meshack Makau', 'Defender', 4, 'Kenyan', NULL, NULL, 'Captain and leadership rock.', NULL, 1, 0, 20, 0, ARRAY['Captain'], 'Mesh / Captain', NULL, false),
('Churchill Onyango', 'Defender', 3, 'Kenyan', NULL, NULL, 'Versatile defender with strong positioning.', NULL, 0, 2, 18, 0, '{}', 'Chachoo', NULL, false),
('Kenneth Sekolya', 'Defender', 2, 'Kenyan', NULL, NULL, 'Solid left-back with overlapping runs.', NULL, 0, 3, 16, 0, '{}', 'Kenneth', NULL, false),
('Stephen Nabugo', 'Defender', 5, 'Kenyan', NULL, NULL, 'Goal-scoring threat from the back!', NULL, 2, 1, 15, 0, '{}', 'Nabugo', NULL, false),
('Godfrey Murugi', 'Defender', 15, 'Kenyan', NULL, NULL, 'Defensive stalwart full-back.', NULL, 0, 1, 14, 0, '{}', 'Murugi', NULL, false),
('George Karani', 'Midfielder', 8, 'Kenyan', NULL, NULL, 'Creative midfielder and playmaker.', NULL, 3, 7, 18, 0, ARRAY['Playmaker'], 'Jijo', NULL, false),
('Edward Mungai', 'Forward', 10, 'Kenyan', NULL, NULL, 'Reliable forward with playmaking flair.', NULL, 4, 4, 17, 0, '{}', 'Edu', NULL, false),
('Joash Emmanuel', 'Forward', 17, 'Kenyan', NULL, NULL, 'Energetic forward who presses relentlessly.', NULL, 2, 1, 12, 0, '{}', 'Joash', NULL, false),
('John Mwikiche', 'Forward', 18, 'Kenyan', NULL, NULL, 'Box-to-box dynamo striker.', NULL, 3, 2, 14, 0, '{}', 'Mukii', NULL, false),
('Kelvin Mbalanya', 'Midfielder', 6, 'Kenyan', NULL, NULL, 'Midfield engine. Tireless running.', NULL, 1, 2, 16, 0, '{}', 'Mukisa', NULL, false),
('Robert Uvoo', 'Midfielder', 12, 'Kenyan', NULL, NULL, 'Utility player. Versatile and reliable.', NULL, 1, 1, 13, 0, '{}', 'Rober', NULL, false),
('Dennis Mwania', 'Midfielder', 20, 'Kenyan', NULL, NULL, 'Impact sub bringing energy off the bench.', NULL, 1, 0, 10, 0, '{}', 'Denno', NULL, false),
('Joram Nzila', 'Midfielder', 22, 'Kenyan', NULL, NULL, 'Youth prospect with a bright future.', NULL, 0, 1, 8, 0, '{}', 'Nzila', NULL, false),
('John Mativo', 'Forward', 19, 'Kenyan', NULL, NULL, 'Goal poacher with instinctive movement.', NULL, 3, 0, 11, 0, '{}', 'Balo', NULL, false),
('James Gitau', 'Defender', 16, 'Kenyan', NULL, NULL, 'Defensive cover with tactical discipline.', NULL, 0, 0, 9, 0, '{}', 'Jemo', NULL, false),
('Rooney Kyalo', 'Forward', 21, 'Kenyan', NULL, NULL, 'Attacking flair player.', NULL, 2, 1, 10, 0, '{}', 'Rooney', NULL, false),
('Philip Similu', 'Defender', 23, 'Kenyan', NULL, NULL, 'Versatile backup.', NULL, 0, 0, 7, 0, '{}', 'Similu', NULL, false),
('Kangalu', 'Forward', 24, 'Kenyan', NULL, NULL, 'Speed demon on the wing.', NULL, 1, 2, 8, 0, '{}', 'Kangalu', NULL, false),
('Jamal', 'Midfielder', 25, 'Kenyan', NULL, NULL, 'Creative spark in midfield.', NULL, 1, 3, 9, 0, '{}', 'Jamal', NULL, false),
('Herrera', 'Midfielder', 26, 'Kenyan', NULL, NULL, 'Tactical ace. Composure and intelligence.', NULL, 0, 2, 10, 0, '{}', 'Herrera', NULL, false),
('Kibwa', 'Defender', 27, 'Kenyan', NULL, NULL, 'Solid anchor at the back.', NULL, 0, 0, 6, 0, '{}', 'Kibwa', NULL, false),
('Nasirito', 'Midfielder', 28, 'Kenyan', NULL, NULL, 'Emerging talent from youth setup.', NULL, 0, 1, 5, 0, '{}', 'Nasirito', NULL, false),
('Nyamire', 'Forward', 29, 'Kenyan', NULL, NULL, 'Goal getter with natural finishing.', NULL, 2, 0, 7, 0, '{}', 'Nyamire', NULL, false),
('Drina', 'Forward', 30, 'Kenyan', NULL, NULL, 'Powerful striker.', NULL, 1, 1, 6, 0, '{}', 'Drina', NULL, false);

-- SEED STANDINGS
INSERT INTO public.standings (team, position, played, won, drawn, lost, goals_for, goals_against) VALUES
('Kibera Soccer', 1, 14, 10, 2, 2, 22, 6),
('Police Youth', 2, 14, 6, 5, 3, 22, 12),
('FC Dynamo', 3, 14, 6, 5, 3, 19, 13),
('Kangemi AllStars', 4, 14, 7, 2, 5, 13, 9),
('Kariobangi Legends Y.', 5, 13, 6, 4, 3, 22, 10),
('Sango Sportiff', 6, 14, 6, 3, 5, 11, 14),
('Bandari Youth', 7, 13, 5, 5, 3, 19, 10),
('Marafiki FC', 8, 14, 5, 5, 4, 16, 11),
('Mombasa Stars', 9, 13, 6, 2, 5, 14, 15),
('Githunguri Seniors', 10, 14, 5, 4, 5, 10, 12),
('Ruiru Hotstars', 11, 13, 5, 3, 5, 12, 11),
('Segera FC', 12, 12, 3, 4, 5, 16, 27),
('Dandora Youth', 13, 14, 3, 4, 7, 13, 24),
('Kenya Navy FC', 14, 13, 2, 6, 5, 9, 13),
('Dummen Orange', 15, 12, 1, 3, 8, 8, 25),
('Ishiara FC', 16, 13, 0, 5, 8, 4, 18);

-- SEED NEWS
INSERT INTO public.news (title, excerpt, date, category, image, is_hot) VALUES
('Cup Heroics! Machisu Saves Two Penalties!', 'FC Dynamo beat Kibera Black Stars 4-3 on penalties to advance to Mozzart Bet Cup Round of 32! GK Brian Machisu saved two crucial kicks.', 'Feb 7, 2026', 'Cup', 'https://res.cloudinary.com/dbwfwuctp/image/upload/machisu2_icqeqq.jpg', true),
('Dynamo Rise to 3rd in Zone B!', 'With 23 points from 14 games, FC Dynamo climb to 3rd place in FKF Division One Zone B.', 'Feb 8, 2026', 'Matches', NULL, false),
('Mashujaa Cup Victory: 1-0!', 'Enoch Ouma penalty secured the Mashujaa Day Cup vs AFC Leopards Youth. KSh 500,000 prize won!', 'Oct 20, 2025', 'Cup', 'https://res.cloudinary.com/dbwfwuctp/image/upload/dynamocert_tqzjol.jpg', true),
('Nzamalu Jr Signs from Kibwezi FC', 'Exciting young forward joins from Kibwezi FC. Head Coach Januaris Mwendwa excited.', 'Sep 15, 2025', 'Transfers', 'https://res.cloudinary.com/dbwfwuctp/image/upload/nzamaludp_lsogkf.jpg', false),
('Community Equipment Donation', 'Over 200 sports items donated to local youth programs. Community first!', 'Oct 5, 2025', 'Community', 'https://res.cloudinary.com/dbwfwuctp/image/upload/topfans_h25x81.jpg', false),
('Awarded 3-0 Win vs Kariobangi Legends', 'FKF awarded full points after match abandoned due to fan invasion.', 'Dec 8, 2025', 'Matches', NULL, false),
('2024: The Night Kitui Rose!', 'A look back at the 4-1 playoff victory over Bumbani Stars FC. Agogo''s injury-time thunderbolt.', 'Jun 15, 2024', 'Matches', NULL, false),
('Para-Volleyball Exhibition', 'FC Dynamo supports inclusive sport with a para-volleyball exhibition at Ithookwe.', 'Sep 2025', 'Community', NULL, false),
('Solid Point vs Bandari Youth', 'Hard-earned 1-1 draw at home. Churchill Onyango immense at the back.', 'Dec 15, 2025', 'Matches', NULL, false),
('Mkapa Stadium Roars!', 'Packed stands witness thrilling cup action. Electric atmosphere!', 'Feb 7, 2026', 'Community', 'https://res.cloudinary.com/dbwfwuctp/image/upload/mkapafans_rdh4pf.jpg', false),
('Coach Januaris: The Mastermind', 'Profile: His 4-3-3 system has transformed Dynamo.', 'Jan 2026', 'Community', 'https://res.cloudinary.com/dbwfwuctp/image/upload/januaris_ggcz3z.jpg', false),
('Youth Academy Graduates Shine', 'Joram Nzila, Nasirito, and Kangalu have made first-team debuts.', 'Nov 2025', 'Transfers', 'https://res.cloudinary.com/dbwfwuctp/image/upload/subsduringgame_rvilqq.jpg', false),
('Social Media Explodes!', '23K+ Facebook likes with viral reels of Machisu saves and Agogo celebrations.', 'Feb 2026', 'Community', 'https://res.cloudinary.com/dbwfwuctp/image/upload/teaminhomekits_aa5dkm.jpg', false),
('Mr Sisuu: The Mascot Making Waves!', 'Kelvin Okaru aka Balo doubles as the beloved mascot Mr Sisuu.', 'Jan 2026', 'Community', 'https://res.cloudinary.com/dbwfwuctp/image/upload/vokemrsisudynamoteammascot_znpsuo.jpg', false),
('Director Hassan Mohammed Honored', 'Recognized for contributions to grassroots football development in Kitui County.', 'Nov 2025', 'Community', 'https://res.cloudinary.com/dbwfwuctp/image/upload/hassanrecognition_rjs4ay.jpg', false);

-- SEED GALLERY
INSERT INTO public.gallery (src, alt, span, sort_order) VALUES
('https://res.cloudinary.com/dbwfwuctp/image/upload/teaminhomekits_aa5dkm.jpg', 'FC Dynamo team in home kits', 'col-span-2 row-span-2', 1),
('https://res.cloudinary.com/dbwfwuctp/image/upload/machisu2_icqeqq.jpg', 'Brian Machisu in action', NULL, 2),
('https://res.cloudinary.com/dbwfwuctp/image/upload/topfans_h25x81.jpg', 'Top fans celebrating', NULL, 3),
('https://res.cloudinary.com/dbwfwuctp/image/upload/mkapafans_rdh4pf.jpg', 'Packed Mkapa Stadium', 'col-span-2', 4),
('https://res.cloudinary.com/dbwfwuctp/image/upload/voke_tminpd.jpg', 'Kelvin Okaru action', NULL, 5),
('https://res.cloudinary.com/dbwfwuctp/image/upload/dynamocert_tqzjol.jpg', 'Dynamo trophy', NULL, 6),
('https://res.cloudinary.com/dbwfwuctp/image/upload/januaris_ggcz3z.jpg', 'Coach Januaris Mwendwa', NULL, 7),
('https://res.cloudinary.com/dbwfwuctp/image/upload/hassanrecognition_rjs4ay.jpg', 'Director Hassan recognition', NULL, 8),
('https://res.cloudinary.com/dbwfwuctp/image/upload/voke1_zakuwu.jpg', 'Voke portrait', 'col-span-2 row-span-2', 9),
('https://res.cloudinary.com/dbwfwuctp/image/upload/mkapafans2_zhaked.jpg', 'Mkapa fans close-up', NULL, 10),
('https://res.cloudinary.com/dbwfwuctp/image/upload/mkapafans3_nllyeg.jpg', 'Mkapa fans tribune', NULL, 11),
('https://res.cloudinary.com/dbwfwuctp/image/upload/nzamaludp_lsogkf.jpg', 'Nzamalu Junior', NULL, 12),
('https://res.cloudinary.com/dbwfwuctp/image/upload/vokemrsisudynamoteammascot_znpsuo.jpg', 'Mr Sisuu mascot', 'col-span-2', 13),
('https://res.cloudinary.com/dbwfwuctp/image/upload/subsduringgame_rvilqq.jpg', 'Subs during game', NULL, 14),
('https://res.cloudinary.com/dbwfwuctp/image/upload/images_1_josnpl.jpg', 'FC Dynamo club crest', NULL, 18);

-- SEED PRODUCTS
INSERT INTO public.products (name, price, description, badge, sort_order) VALUES
('Home Jersey 2025/26', 2500, 'Official red and black home kit', 'Best Seller', 1),
('Away Jersey 2025/26', 2500, 'Classic white away kit', 'New', 2),
('Training Kit', 1800, 'Lightweight training jersey', NULL, 3),
('FC Dynamo Scarf', 800, 'Red and black supporter scarf', NULL, 4),
('Cap - Winning Mentality', 600, 'Embroidered club cap', NULL, 5),
('Supporter Mug', 500, 'Ceramic mug with club crest', NULL, 6);

-- SEED SETTINGS
INSERT INTO public.settings (key, value) VALUES
('ticket_price', '50'),
('season', '2025/26'),
('club_name', 'FC Dynamo Kitui'),
('league_position', '3'),
('league_points', '23');
