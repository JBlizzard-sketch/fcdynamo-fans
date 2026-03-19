import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Trophy, Target, Crown, TrendingUp, Medal, User, Award } from "lucide-react";
import { useLeaderboard, useAllMyPredictions, useClaimGuestPredictions, getGuestId } from "@/hooks/use-predictions";
import { useFixtures } from "@/hooks/use-supabase-data";
import { useAuth } from "@/contexts/AuthContext";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/hooks/use-toast";
import AchievementBadges from "@/components/AchievementBadges";
import WeeklyChallenge from "@/components/WeeklyChallenge";

const Predictions = () => {
  const [tab, setTab] = useState<"leaderboard" | "mine" | "badges">("leaderboard");
  const { data: leaderboard, isLoading: lbLoading } = useLeaderboard();
  const { data: myPredictions, isLoading: myLoading } = useAllMyPredictions();
  const { data: fixtures } = useFixtures();
  const { user } = useAuth();
  const claim = useClaimGuestPredictions();

  const fixtureMap = new Map(fixtures?.map(f => [f.id, f]) || []);

  const handleClaim = () => {
    claim.mutate(undefined, {
      onSuccess: (count) => {
        if (count > 0) {
          toast({ title: `🎉 Claimed ${count} prediction${count > 1 ? "s" : ""}!` });
        } else {
          toast({ title: "No guest predictions to claim" });
        }
      },
    });
  };

  return (
    <main>
      {/* Hero */}
      <section className="page-hero">
        <div className="absolute inset-0">
          <img src="https://res.cloudinary.com/dbwfwuctp/image/upload/mkapafans3_nllyeg.jpg" alt="Fans" className="w-full h-full object-cover" />
          <div className="page-hero-overlay" />
          <div className="absolute inset-0 noise-overlay opacity-40" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="red-line-wide" />
              <span className="font-accent text-primary text-sm tracking-[0.3em]">GAMIFICATION</span>
            </div>
            <h1 className="font-display text-6xl md:text-8xl text-primary-foreground text-shadow-hero leading-[0.9]">
              Predict <span className="text-gradient-ember">& Win</span>
            </h1>
            <p className="text-primary-foreground/50 mt-4 text-lg max-w-lg">
              Predict match scores, earn points, climb the leaderboard. 🎯 Exact score = 3pts · Correct result = 1pt
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          {/* Weekly Challenge spotlight */}
          <div className="mb-10 max-w-2xl mx-auto">
            <WeeklyChallenge />
          </div>
          {/* Claim banner for logged-in users */}
          {user && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-4 rounded-xl border border-primary/20 bg-primary/5 flex items-center justify-between flex-wrap gap-3"
            >
              <p className="text-sm text-foreground">
                <Target className="w-4 h-4 inline mr-2 text-primary" />
                Made predictions as a guest? Claim them to your account!
              </p>
              <button
                onClick={handleClaim}
                disabled={claim.isPending}
                className="px-4 py-2 bg-primary text-primary-foreground font-display text-xs tracking-wider rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                {claim.isPending ? "Claiming..." : "Claim Predictions"}
              </button>
            </motion.div>
          )}

          {/* Tabs */}
          <div className="flex gap-2 mb-8 flex-wrap">
            {(["leaderboard", "mine", "badges"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-6 py-2.5 font-display text-sm tracking-wide rounded-full transition-all duration-300 ${
                  tab === t ? "bg-primary text-primary-foreground shadow-glow" : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {t === "leaderboard" ? "🏆 Leaderboard" : t === "mine" ? "🎯 My Predictions" : "🏅 Badges"}
              </button>
            ))}
          </div>

          {tab === "leaderboard" && (
            <div>
              {lbLoading ? (
                <div className="space-y-3">
                  {[1,2,3,4,5].map(i => <Skeleton key={i} className="h-16 w-full rounded-xl" />)}
                </div>
              ) : !leaderboard?.length ? (
                <div className="text-center py-20">
                  <Trophy className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="font-display text-xl text-muted-foreground">No predictions yet</p>
                  <p className="text-sm text-muted-foreground/60 mt-2">Be the first to predict! Head to <Link to="/fixtures" className="text-primary hover:underline">Fixtures</Link></p>
                </div>
              ) : (
                <div className="space-y-2">
                  {/* Top 3 podium */}
                  {leaderboard.length >= 3 && (
                    <div className="grid grid-cols-3 gap-4 mb-8">
                      {[1, 0, 2].map((idx) => {
                        const entry = leaderboard[idx];
                        if (!entry) return null;
                        const rank = idx + 1;
                        const isFirst = rank === 1;
                        return (
                          <motion.div
                            key={entry.user_id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className={`premium-card-glow p-6 text-center ${isFirst ? "order-2 -mt-4" : idx === 0 ? "order-1 mt-4" : "order-3 mt-4"}`}
                          >
                            <div className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center ${
                              rank === 1 ? "bg-yellow-500/20" : rank === 2 ? "bg-gray-400/20" : "bg-amber-700/20"
                            }`}>
                              {rank === 1 ? <Crown className="w-6 h-6 text-yellow-500" /> :
                               rank === 2 ? <Medal className="w-6 h-6 text-gray-400" /> :
                               <Medal className="w-5 h-5 text-amber-700" />}
                            </div>
                            {entry.avatar_url ? (
                              <img src={entry.avatar_url} alt="" className="w-14 h-14 rounded-full mx-auto mb-2 border-2 border-primary/30 object-cover" />
                            ) : (
                              <div className="w-14 h-14 rounded-full mx-auto mb-2 bg-muted flex items-center justify-center">
                                <User className="w-6 h-6 text-muted-foreground" />
                              </div>
                            )}
                            <p className="font-display text-sm text-foreground truncate">{entry.display_name || "Fan"}</p>
                            <p className="font-accent text-2xl text-primary mt-1">{entry.total_points}</p>
                            <p className="text-[10px] text-muted-foreground">pts · {entry.exact_scores} exact</p>
                          </motion.div>
                        );
                      })}
                    </div>
                  )}

                  {/* Full table */}
                  <div className="premium-card-static overflow-hidden">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-muted/50 border-b border-border/50">
                          <th className="text-left p-4 font-display text-[10px] text-muted-foreground tracking-wider">#</th>
                          <th className="text-left p-4 font-display text-[10px] text-muted-foreground tracking-wider">Fan</th>
                          <th className="text-center p-4 font-display text-[10px] text-muted-foreground tracking-wider">Predictions</th>
                          <th className="text-center p-4 font-display text-[10px] text-muted-foreground tracking-wider">Exact</th>
                          <th className="text-center p-4 font-display text-[10px] text-muted-foreground tracking-wider">Points</th>
                        </tr>
                      </thead>
                      <tbody>
                        {leaderboard.map((entry, i) => (
                          <tr
                            key={entry.user_id}
                            className={`border-t border-border/50 transition-colors ${
                              entry.user_id === user?.id ? "bg-primary/8" : "hover:bg-muted/30"
                            }`}
                          >
                            <td className="p-4 font-display text-muted-foreground">{i + 1}</td>
                            <td className="p-4">
                              <div className="flex items-center gap-3">
                                {entry.avatar_url ? (
                                  <img src={entry.avatar_url} alt="" className="w-8 h-8 rounded-full object-cover" />
                                ) : (
                                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                                    <User className="w-4 h-4 text-muted-foreground" />
                                  </div>
                                )}
                                <span className="font-display text-foreground">{entry.display_name || "Fan"}</span>
                                {entry.user_id === user?.id && (
                                  <span className="text-[8px] bg-primary/20 text-primary px-1.5 py-0.5 rounded-full font-display">YOU</span>
                                )}
                              </div>
                            </td>
                            <td className="p-4 text-center text-muted-foreground">{entry.prediction_count}</td>
                            <td className="p-4 text-center text-muted-foreground">{entry.exact_scores}</td>
                            <td className="p-4 text-center font-display font-bold text-foreground">{entry.total_points}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === "mine" && (
            <div>
              {myLoading ? (
                <div className="space-y-3">
                  {[1,2,3].map(i => <Skeleton key={i} className="h-20 w-full rounded-xl" />)}
                </div>
              ) : !myPredictions?.length ? (
                <div className="text-center py-20">
                  <Target className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="font-display text-xl text-muted-foreground">No predictions yet</p>
                  <p className="text-sm text-muted-foreground/60 mt-2">
                    Go to <Link to="/fixtures" className="text-primary hover:underline">Fixtures</Link> and predict upcoming matches!
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {myPredictions.map((p, i) => {
                    const fixture = fixtureMap.get(p.fixture_id);
                    if (!fixture) return null;
                    return (
                      <motion.div
                        key={p.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.03 }}
                        className="premium-card-glow p-5 flex items-center justify-between"
                      >
                        <div>
                          <p className="font-display text-sm text-foreground">
                            {fixture.home_team} vs {fixture.away_team}
                          </p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">{fixture.date} · {fixture.competition}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-accent text-xl text-foreground">{p.predicted_home} - {p.predicted_away}</p>
                          {fixture.score && (
                            <p className="text-xs text-muted-foreground mt-0.5">
                              Actual: <span className="text-primary font-accent">{fixture.score}</span>
                              {p.points_awarded !== null && (
                                <span className={`ml-2 ${
                                  p.points_awarded === 3 ? "text-green-400" : p.points_awarded === 1 ? "text-yellow-400" : "text-muted-foreground"
                                }`}>
                                  +{p.points_awarded}pts
                                </span>
                              )}
                            </p>
                          )}
                          {!fixture.score && (
                            <p className="text-[10px] text-primary/60">⏳ Awaiting result</p>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}

                  {/* Summary */}
                  <div className="mt-6 p-5 rounded-xl bg-muted/30 border border-border/50 flex items-center justify-around">
                    <div className="text-center">
                      <p className="font-accent text-2xl text-foreground">
                        {myPredictions.reduce((s, p) => s + (p.points_awarded ?? 0), 0)}
                      </p>
                      <p className="text-[10px] text-muted-foreground font-display tracking-wider">TOTAL POINTS</p>
                    </div>
                    <div className="text-center">
                      <p className="font-accent text-2xl text-foreground">{myPredictions.length}</p>
                      <p className="text-[10px] text-muted-foreground font-display tracking-wider">PREDICTIONS</p>
                    </div>
                    <div className="text-center">
                      <p className="font-accent text-2xl text-foreground">
                        {myPredictions.filter(p => p.points_awarded === 3).length}
                      </p>
                      <p className="text-[10px] text-muted-foreground font-display tracking-wider">EXACT SCORES</p>
                    </div>
                  </div>

                  {/* Compact earned badges */}
                  <div className="mt-4">
                    <AchievementBadges predictions={myPredictions} fixtures={fixtures} compact />
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === "badges" && (
            <div>
              {myLoading ? (
                <div className="space-y-3">
                  {[1,2,3].map(i => <Skeleton key={i} className="h-20 w-full rounded-xl" />)}
                </div>
              ) : (
                <AchievementBadges
                  predictions={myPredictions || []}
                  fixtures={fixtures}
                />
              )}
            </div>
          )}

          {!user && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-10 p-6 rounded-2xl border border-primary/20 bg-primary/5 text-center"
            >
              <TrendingUp className="w-10 h-10 text-primary mx-auto mb-3" />
              <h3 className="font-display text-xl text-foreground mb-2">Want to appear on the leaderboard?</h3>
              <p className="text-sm text-muted-foreground mb-4">Sign up for free to claim your predictions and compete with other fans!</p>
              <Link
                to="/join"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-display text-sm tracking-wider rounded-lg hover:bg-primary/90 transition-colors shadow-glow"
              >
                Join Now — It's Free
              </Link>
            </motion.div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Predictions;
