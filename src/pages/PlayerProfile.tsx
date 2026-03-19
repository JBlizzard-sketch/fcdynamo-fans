import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, User, Trophy, Target, Footprints, Shield, Star, Calendar, Ruler, Flag, Hash, TrendingUp, Radar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { usePlayers, useFixtures, useMatchReports } from "@/hooks/use-supabase-data";
import { Skeleton } from "@/components/ui/skeleton";
import { PlayerRadarChart } from "@/components/PlayerRadarChart";
import { PlayerSeasonProgress } from "@/components/PlayerSeasonProgress";

const StatBox = ({ icon: Icon, label, value }: { icon: any; label: string; value: string | number }) => (
  <div className="bg-muted rounded-xl p-4 text-center group hover:bg-primary/10 transition-colors duration-300">
    <Icon className="w-5 h-5 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
    <p className="font-display text-2xl md:text-3xl text-foreground leading-none">{value}</p>
    <p className="text-[10px] font-display tracking-wider text-muted-foreground mt-1.5">{label}</p>
  </div>
);

const PlayerProfile = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: players, isLoading } = usePlayers();
  const { data: fixtures } = useFixtures();
  const { data: matchReports } = useMatchReports();

  const player = players?.find(p => p.id === id);

  // Find matches where FC Dynamo played (for match history context)
  const completedMatches = fixtures
    ?.filter(f => f.score && (f.home_team === "FC Dynamo" || f.away_team === "FC Dynamo"))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 8) || [];

  // Find reports that mention this player (basic heuristic - check narrative)
  const playerMentions = matchReports?.filter(r =>
    player && (r.narrative?.toLowerCase().includes(player.name.toLowerCase()) ||
    (player.nickname && r.narrative?.toLowerCase().includes(player.nickname.toLowerCase())))
  ) || [];

  if (isLoading) {
    return (
      <main>
        <section className="page-hero"><div className="absolute inset-0 bg-secondary" /></section>
        <section className="section-padding bg-background">
          <div className="container mx-auto px-4 max-w-4xl">
            <Skeleton className="h-80 w-full rounded-2xl mb-8" />
            <Skeleton className="h-8 w-1/2 mb-4" />
            <Skeleton className="h-4 w-full" />
          </div>
        </section>
      </main>
    );
  }

  if (!player) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="font-display text-4xl text-foreground mb-4">Player Not Found</h1>
          <Link to="/squad" className="text-primary font-display tracking-wider hover:underline">← Back to Squad</Link>
        </div>
      </main>
    );
  }

  const positionColor = {
    Forward: "from-primary to-accent",
    Midfielder: "from-primary to-primary/60",
    Defender: "from-secondary to-primary/40",
    Goalkeeper: "from-primary/80 to-secondary",
  }[player.position] || "from-primary to-accent";

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${positionColor} opacity-90`} />
        <div className="absolute inset-0 bg-secondary/60" />
        {player.image && (
          <div className="absolute inset-0">
            <img src={player.image} alt={player.name} className="w-full h-full object-cover opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/80 to-secondary/40" />
          </div>
        )}

        <div className="container mx-auto px-4 relative py-20 md:py-28">
          <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-primary-foreground/60 hover:text-primary-foreground font-display text-sm tracking-wider mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Squad
          </button>

          <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
            {/* Player image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative shrink-0"
            >
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden border-4 border-primary/30 shadow-elevated">
                {player.image ? (
                  <img src={player.image} alt={player.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="gradient-hero w-full h-full flex items-center justify-center">
                    <User className="w-20 h-20 text-primary-foreground/30" />
                  </div>
                )}
              </div>
              <div className="absolute -bottom-3 -right-3 bg-primary text-primary-foreground font-display text-3xl w-14 h-14 rounded-xl flex items-center justify-center shadow-glow">
                {player.number}
              </div>
            </motion.div>

            {/* Player info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="flex-1"
            >
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <span className="text-xs font-display tracking-wider bg-primary/80 text-primary-foreground px-3 py-1 rounded-full">{player.position}</span>
                {player.is_key_player && (
                  <Badge className="text-[9px] font-display tracking-wider bg-primary text-primary-foreground border-0 shadow-glow">
                    ⭐ KEY PLAYER
                  </Badge>
                )}
              </div>

              <h1 className="font-display text-4xl md:text-6xl text-secondary-foreground text-shadow-hero leading-tight mb-2">
                {player.name}
              </h1>

              {player.nickname && (
                <p className="font-display text-xl text-primary tracking-wider mb-4">"{player.nickname}"</p>
              )}

              <p className="text-secondary-foreground/70 text-lg leading-relaxed max-w-2xl mb-6">{player.bio}</p>

              <div className="flex items-center gap-6 text-sm text-secondary-foreground/50 flex-wrap">
                {player.nationality && (
                  <span className="flex items-center gap-1.5"><Flag className="w-4 h-4" /> {player.nationality}</span>
                )}
                {player.dob && (
                  <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {player.dob}</span>
                )}
                {player.height && (
                  <span className="flex items-center gap-1.5"><Ruler className="w-4 h-4" /> {player.height}</span>
                )}
                <span className="flex items-center gap-1.5"><Hash className="w-4 h-4" /> #{player.number}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="bg-background py-0 relative z-10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="-mt-10 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            <StatBox icon={Target} label="Goals" value={player.goals ?? 0} />
            <StatBox icon={Footprints} label="Assists" value={player.assists ?? 0} />
            <StatBox icon={Star} label="Appearances" value={player.appearances ?? 0} />
            <StatBox icon={Shield} label={player.position === "Goalkeeper" ? "Clean Sheets" : "Clean Sheets"} value={player.clean_sheets ?? 0} />
          </motion.div>
        </div>
      </section>

      {/* Performance Analytics */}
      <section className="section-padding bg-background pb-0">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Radar Chart */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="premium-card-static p-6">
              <div className="flex items-center gap-2 mb-4">
                <Radar className="w-5 h-5 text-primary" />
                <h3 className="font-display text-lg text-foreground">Performance Radar</h3>
              </div>
              <PlayerRadarChart
                player={player}
                maxValues={{
                  goals: Math.max(...(players?.map(p => p.goals ?? 0) || [10]), 1),
                  assists: Math.max(...(players?.map(p => p.assists ?? 0) || [5]), 1),
                  appearances: Math.max(...(players?.map(p => p.appearances ?? 0) || [20]), 1),
                  cleanSheets: Math.max(...(players?.map(p => p.clean_sheets ?? 0) || [10]), 1),
                }}
              />
              <p className="text-[10px] text-muted-foreground text-center mt-2">Relative to squad maximums · 2025/26 season</p>
            </motion.div>

            {/* Season Progress */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} viewport={{ once: true }} className="premium-card-static p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-primary" />
                <h3 className="font-display text-lg text-foreground">Season Progress</h3>
              </div>
              <PlayerSeasonProgress fixtures={fixtures || []} />
              <p className="text-[10px] text-muted-foreground text-center mt-2">Cumulative team points · FKF Div One Zone B</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left: Career highlight + badges */}
            <div className="lg:col-span-2 space-y-10">
              {/* Career Highlight */}
              {player.highlight && (
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                  <div className="red-line mb-4" />
                  <h2 className="font-display text-2xl text-foreground mb-5">Career Highlight</h2>
                  <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-6">
                    <Trophy className="w-8 h-8 text-primary mb-3" />
                    <p className="text-foreground leading-relaxed text-lg">{player.highlight}</p>
                  </div>
                </motion.div>
              )}

              {/* Match History */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <div className="red-line mb-4" />
                <h2 className="font-display text-2xl text-foreground mb-5">Recent Match History</h2>
                <div className="space-y-3">
                  {completedMatches.length > 0 ? completedMatches.map((match, i) => {
                    const isDynamoHome = match.home_team === "FC Dynamo";
                    const opponent = isDynamoHome ? match.away_team : match.home_team;
                    const score = match.score || "0-0";
                    const parts = score.split("-").map(s => parseInt(s.trim()));
                    const dynamoGoals = isDynamoHome ? parts[0] : parts[1];
                    const opponentGoals = isDynamoHome ? parts[1] : parts[0];
                    const resultLetter = dynamoGoals > opponentGoals ? "W" : dynamoGoals < opponentGoals ? "L" : "D";
                    const resultColor = resultLetter === "W" ? "bg-green-500/15 text-green-500 border-green-500/30" : resultLetter === "L" ? "bg-destructive/15 text-destructive border-destructive/30" : "bg-muted text-muted-foreground border-border";

                    return (
                      <motion.div
                        key={match.id}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-4 p-4 premium-card-static"
                      >
                        <div className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center font-display text-sm ${resultColor}`}>
                          {resultLetter}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-display text-sm text-card-foreground truncate">
                            {isDynamoHome ? "vs" : "@"} {opponent}
                          </p>
                          <p className="text-[10px] text-muted-foreground">{match.date} · {match.competition}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-display text-lg text-foreground">{match.score}</p>
                          {match.pen_score && <p className="text-[9px] text-primary font-display">{match.pen_score} pens</p>}
                        </div>
                      </motion.div>
                    );
                  }) : (
                    <p className="text-muted-foreground text-sm italic">No match history available yet.</p>
                  )}
                </div>
                <Link to="/fixtures" className="inline-flex items-center gap-2 mt-4 text-primary font-display text-xs tracking-wider hover:underline">
                  View All Fixtures →
                </Link>
              </motion.div>

              {/* Match report mentions */}
              {playerMentions.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                  <div className="red-line mb-4" />
                  <h2 className="font-display text-2xl text-foreground mb-5">In The Headlines</h2>
                  <div className="space-y-3">
                    {playerMentions.slice(0, 4).map((report) => (
                      <div key={report.id} className="premium-card-static p-5">
                        <h3 className="font-display text-lg text-card-foreground mb-2">{report.headline}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">{report.narrative}</p>
                        {report.badges && report.badges.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {report.badges.map((b) => (
                              <Badge key={b} variant="secondary" className="text-[9px]">{b}</Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Right sidebar */}
            <div className="space-y-6">
              {/* Player info card */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="premium-card-static p-6">
                <h3 className="font-display text-lg text-foreground mb-4">Player Info</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Position</span>
                    <span className="text-foreground font-display">{player.position}</span>
                  </div>
                  <div className="border-t border-border/50" />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Number</span>
                    <span className="text-foreground font-display">#{player.number}</span>
                  </div>
                  <div className="border-t border-border/50" />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Nationality</span>
                    <span className="text-foreground">{player.nationality || "Kenyan"}</span>
                  </div>
                  {player.dob && (
                    <>
                      <div className="border-t border-border/50" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Date of Birth</span>
                        <span className="text-foreground">{player.dob}</span>
                      </div>
                    </>
                  )}
                  {player.height && (
                    <>
                      <div className="border-t border-border/50" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Height</span>
                        <span className="text-foreground">{player.height}</span>
                      </div>
                    </>
                  )}
                  <div className="border-t border-border/50" />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Season</span>
                    <span className="text-foreground font-display">2025/26</span>
                  </div>
                </div>
              </motion.div>

              {/* Badges */}
              {player.badges && player.badges.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="premium-card-static p-6">
                  <h3 className="font-display text-lg text-foreground mb-4">Achievements</h3>
                  <div className="flex flex-wrap gap-2">
                    {player.badges.map((badge) => (
                      <div key={badge} className="px-3 py-2 bg-primary/10 border border-primary/20 rounded-xl text-xs font-display tracking-wider text-primary">
                        🏅 {badge}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Quick nav to other players */}
              {players && (
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="premium-card-static p-6">
                  <h3 className="font-display text-lg text-foreground mb-4">More Players</h3>
                  <div className="space-y-2">
                    {players
                      .filter(p => p.id !== player.id && p.is_key_player)
                      .slice(0, 5)
                      .map((p) => (
                        <Link
                          key={p.id}
                          to={`/squad/${p.id}`}
                          className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors group"
                        >
                          <div className="w-9 h-9 rounded-lg overflow-hidden shrink-0">
                            {p.image ? (
                              <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="gradient-hero w-full h-full flex items-center justify-center">
                                <span className="text-[10px] text-primary-foreground/50 font-display">#{p.number}</span>
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-display text-card-foreground truncate group-hover:text-primary transition-colors">{p.name}</p>
                            <p className="text-[10px] text-muted-foreground">{p.position} · #{p.number}</p>
                          </div>
                        </Link>
                      ))}
                  </div>
                  <Link to="/squad" className="block text-center mt-4 text-xs font-display tracking-wider text-primary hover:underline">
                    View Full Squad →
                  </Link>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PlayerProfile;
