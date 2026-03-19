import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, Trophy, Flame, Shield } from "lucide-react";
import MatchReport from "@/components/MatchReport";
import PredictionCard from "@/components/PredictionCard";
import LiveMatchWidget from "@/components/LiveMatchWidget";
import { useFixtures, useMatchReports, useStandings } from "@/hooks/use-supabase-data";
import { TableSkeleton, ErrorState } from "@/components/LoadingStates";
import { Skeleton } from "@/components/ui/skeleton";

const Fixtures = () => {
  const [tab, setTab] = useState<"upcoming" | "results">("upcoming");
  const { data: fixtures, isLoading: fixturesLoading, error: fixturesError } = useFixtures();
  const { data: matchReports } = useMatchReports();
  const { data: standings, isLoading: standingsLoading } = useStandings();

  const reportMap = new Map(matchReports?.map((r) => [r.fixture_id, r]) || []);

  const upcoming = fixtures?.filter((m) => !m.score).sort((a, b) => a.date.localeCompare(b.date)) || [];
  const results = fixtures?.filter((m) => m.score).sort((a, b) => b.date.localeCompare(a.date)) || [];
  const filtered = tab === "upcoming" ? upcoming : results;

  return (
    <main>
      {/* Cinematic Hero */}
      <section className="page-hero">
        <div className="absolute inset-0">
          <img src="https://res.cloudinary.com/dbwfwuctp/image/upload/mkapafans3_nllyeg.jpg" alt="Mkapa Stadium fans" className="w-full h-full object-cover" />
          <div className="page-hero-overlay" />
          <div className="absolute inset-0 noise-overlay opacity-40" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="red-line-wide" />
              <span className="font-accent text-primary text-sm tracking-[0.3em]">2025/2026 SEASON</span>
            </div>
            <h1 className="font-display text-6xl md:text-8xl text-primary-foreground text-shadow-hero leading-[0.9]">
              Fixtures <span className="text-gradient-ember">&</span> Results
            </h1>
            <p className="text-primary-foreground/50 mt-4 text-lg">FKF Division One Zone B</p>
          </motion.div>

          {/* Live stats pills */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex gap-3 mt-8 flex-wrap">
            <div className="glass-dark px-4 py-2 rounded-full flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-primary" />
              <span className="font-display text-xs text-primary-foreground/70 tracking-wider">{upcoming.length} Upcoming</span>
            </div>
            <div className="glass-dark px-4 py-2 rounded-full flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-primary" />
              <span className="font-display text-xs text-primary-foreground/70 tracking-wider">{results.length} Played</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 relative">
          {/* Live match widget */}
          <div className="mb-8">
            <LiveMatchWidget />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              {/* Tab switcher */}
              <div className="flex gap-2 mb-8">
                {(["upcoming", "results"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`px-6 py-2.5 font-display text-sm tracking-wide rounded-full transition-all duration-300 ${
                      tab === t ? "bg-primary text-primary-foreground shadow-glow" : "bg-muted text-muted-foreground hover:text-foreground hover:shadow-card"
                    }`}
                  >
                    {t === "upcoming" ? `Upcoming (${upcoming.length})` : `Results (${results.length})`}
                  </button>
                ))}
              </div>

              {fixturesLoading && (
                <div className="space-y-4">
                  {[1,2,3,4].map(i => <Skeleton key={i} className="h-32 w-full rounded-xl" />)}
                </div>
              )}
              {fixturesError && <ErrorState message="Failed to load fixtures" />}

              {!fixturesLoading && !fixturesError && (
                <div className="space-y-4">
                  {filtered.map((match, i) => (
                    <motion.div
                      key={match.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="premium-card-glow p-5 md:p-6 relative"
                    >
                      {/* Match number indicator */}
                      {match.match_number && (
                        <div className="absolute -top-3 -left-1 bg-primary text-primary-foreground font-accent text-xs px-3 py-1 rounded-full shadow-glow">
                          M{match.match_number}
                        </div>
                      )}
                      {(match as any).is_featured && !match.score && (
                        <div className="absolute -top-3 right-2 bg-primary/90 text-primary-foreground font-display text-[9px] tracking-[0.15em] px-3 py-1 rounded-full shadow-glow animate-pulse">
                          ⭐ WEEKLY CHALLENGE · 2× POINTS
                        </div>
                      )}

                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground mb-4 flex-wrap">
                        <span className="bg-primary/10 text-primary px-2.5 py-1 rounded-full font-display tracking-wider">{match.competition}</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{match.date}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{match.time}</span>
                        {match.pen_score && (
                          <span className="bg-primary text-primary-foreground px-2.5 py-1 rounded-full font-display tracking-wider animate-pulse">
                            PENS: {match.pen_score}
                          </span>
                        )}
                      </div>

                      {/* Score display */}
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className={`font-display text-lg md:text-xl ${match.home_team === "FC Dynamo" ? "text-primary" : "text-card-foreground"}`}>
                            {match.home_team}
                            {match.home_team === "FC Dynamo" && <Flame className="inline w-4 h-4 ml-1.5 text-primary/60" />}
                          </p>
                        </div>
                        <div className="px-6 text-center">
                          {match.score ? (
                            <div className="bg-secondary/80 rounded-xl px-4 py-2">
                              <p className="font-accent text-3xl text-foreground tracking-wider">{match.score}</p>
                            </div>
                          ) : (
                            <div className="w-16 h-16 rounded-xl bg-muted/50 flex items-center justify-center border border-border/50">
                              <p className="font-accent text-xl text-muted-foreground">VS</p>
                            </div>
                          )}
                        </div>
                        <div className="flex-1 text-right">
                          <p className={`font-display text-lg md:text-xl ${match.away_team === "FC Dynamo" ? "text-primary" : "text-card-foreground"}`}>
                            {match.away_team}
                            {match.away_team === "FC Dynamo" && <Flame className="inline w-4 h-4 ml-1.5 text-primary/60" />}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 mt-3 text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3 text-primary/60" /> {match.venue}
                        {match.note && <span className="ml-2 text-primary font-semibold">· {match.note}</span>}
                      </div>

                      {reportMap.get(match.id) ? (
                        <MatchReport report={{
                          matchId: match.match_number || 0,
                          headline: reportMap.get(match.id)!.headline,
                          narrative: reportMap.get(match.id)!.narrative,
                          keyEvents: reportMap.get(match.id)!.key_events,
                          fanReaction: reportMap.get(match.id)!.fan_reaction || undefined,
                          badges: reportMap.get(match.id)!.badges,
                          image: reportMap.get(match.id)!.image || undefined,
                        }} />
                      ) : match.score ? (
                        <div className="mt-4 border-t border-border/50 pt-3 space-y-3">
                          <PredictionCard fixtureId={match.id} homeTeam={match.home_team} awayTeam={match.away_team} matchDate={match.date} score={match.score} compact isFeatured={(match as any).is_featured} />
                          <p className="text-[10px] text-muted-foreground/50 italic">Match report coming soon — stay tuned!</p>
                        </div>
                      ) : (
                        <div className="mt-4 border-t border-border/50 pt-3">
                          <PredictionCard fixtureId={match.id} homeTeam={match.home_team} awayTeam={match.away_team} matchDate={match.date} compact isFeatured={(match as any).is_featured} />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Standings sidebar */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shadow-inner-glow">
                  <Trophy className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-foreground">Zone B Standings</h3>
                  <p className="text-[10px] text-muted-foreground font-display tracking-wider">FKF DIVISION ONE</p>
                </div>
              </div>

              {standingsLoading && <TableSkeleton rows={16} />}

              {standings && (
                <div className="premium-card-static overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-muted/50 border-b border-border/50">
                          <th className="text-left p-3 font-display text-[10px] text-muted-foreground tracking-wider">#</th>
                          <th className="text-left p-3 font-display text-[10px] text-muted-foreground tracking-wider">Team</th>
                          <th className="text-center p-3 font-display text-[10px] text-muted-foreground tracking-wider">P</th>
                          <th className="text-center p-3 font-display text-[10px] text-muted-foreground tracking-wider">W</th>
                          <th className="text-center p-3 font-display text-[10px] text-muted-foreground tracking-wider">D</th>
                          <th className="text-center p-3 font-display text-[10px] text-muted-foreground tracking-wider">L</th>
                          <th className="text-center p-3 font-display text-[10px] text-muted-foreground tracking-wider">GD</th>
                          <th className="text-center p-3 font-display text-[10px] text-muted-foreground tracking-wider">Pts</th>
                        </tr>
                      </thead>
                      <tbody>
                        {standings.map((s) => (
                          <tr key={s.id} className={`border-t border-border/50 transition-colors ${s.team === "FC Dynamo" ? "bg-primary/8" : "hover:bg-muted/30"}`}>
                            <td className="p-3 text-muted-foreground font-display text-xs">{s.position}</td>
                            <td className={`p-3 font-display text-xs ${s.team === "FC Dynamo" ? "text-primary font-bold" : "text-card-foreground"}`}>
                              {s.team}
                              {s.team === "FC Dynamo" && <span className="ml-1 text-[8px] bg-primary/20 text-primary px-1.5 py-0.5 rounded-full">YOU</span>}
                            </td>
                            <td className="p-3 text-center text-xs text-muted-foreground">{s.played}</td>
                            <td className="p-3 text-center text-xs text-muted-foreground">{s.won}</td>
                            <td className="p-3 text-center text-xs text-muted-foreground">{s.drawn}</td>
                            <td className="p-3 text-center text-xs text-muted-foreground">{s.lost}</td>
                            <td className="p-3 text-center text-xs text-muted-foreground">{s.goal_difference > 0 ? `+${s.goal_difference}` : s.goal_difference}</td>
                            <td className="p-3 text-center font-display font-bold text-foreground">{s.points}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Fixtures;
