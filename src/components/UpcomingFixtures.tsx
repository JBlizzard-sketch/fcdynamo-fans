import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Clock, Calendar, Target } from "lucide-react";
import { useFixtures } from "@/hooks/use-supabase-data";
import { Skeleton } from "@/components/ui/skeleton";
import PredictionCard from "@/components/PredictionCard";

const UpcomingFixtures = () => {
  const { data: fixtures, isLoading } = useFixtures();

  const nextMatch = fixtures?.filter(m => !m.score).sort((a, b) => a.date.localeCompare(b.date))[0];
  const recentResults = fixtures?.filter(m => m.score).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3) || [];

  return (
    <section className="section-padding bg-muted noise-overlay stripe-pattern" aria-label="Fixtures and results">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex items-end justify-between mb-14">
          <div>
            <div className="red-line-wide mb-4" />
            <p className="text-primary font-display text-sm tracking-[0.2em] mb-1">Matchday</p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground">
              Fixtures <span className="text-gradient-ember">& Results</span>
            </h2>
          </div>
          <Link to="/fixtures" className="hidden md:flex items-center gap-2 text-primary font-display text-sm tracking-wide hover:gap-3 transition-all group">
            Full Schedule <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <div className="lg:col-span-2"><Skeleton className="h-72 w-full rounded-2xl" /></div>
          ) : nextMatch ? (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 relative overflow-hidden rounded-2xl shadow-dramatic"
            >
              {/* Gradient background */}
              <div className="absolute inset-0 gradient-hero" />
              <div className="absolute inset-0 noise-overlay" />
              
              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-72 h-72 bg-primary-foreground/5 rounded-full -translate-y-1/3 translate-x-1/3" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-foreground/3 rounded-full translate-y-1/3 -translate-x-1/3" />
              
              <div className="relative p-8 md:p-12">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-primary-foreground animate-glow-pulse" />
                  <p className="font-display text-xs tracking-[0.25em] text-primary-foreground/60">Next Match · {nextMatch.competition}</p>
                </div>
                
                <div className="flex items-center justify-center gap-6 md:gap-16 my-8 md:my-12">
                  <div className="text-center flex-1">
                    <p className="font-accent text-3xl md:text-5xl text-primary-foreground leading-tight tracking-wider">{nextMatch.home_team}</p>
                  </div>
                  <div className="text-center shrink-0">
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl glass-premium flex items-center justify-center animate-float">
                      <p className="font-accent text-3xl md:text-4xl text-primary-foreground/50">VS</p>
                    </div>
                  </div>
                  <div className="text-center flex-1">
                    <p className="font-accent text-3xl md:text-5xl text-primary-foreground leading-tight tracking-wider">{nextMatch.away_team}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-center gap-8 text-sm text-primary-foreground/70 flex-wrap mb-8">
                  <span className="flex items-center gap-2 glass px-4 py-2 rounded-full">
                    <Calendar className="w-4 h-4 text-primary-foreground/50" /> {nextMatch.date}
                  </span>
                  <span className="flex items-center gap-2 glass px-4 py-2 rounded-full">
                    <Clock className="w-4 h-4 text-primary-foreground/50" /> {nextMatch.time}
                  </span>
                  <span className="flex items-center gap-2 glass px-4 py-2 rounded-full">
                    <MapPin className="w-4 h-4 text-primary-foreground/50" /> {nextMatch.venue}
                  </span>
                </div>

                {/* Inline prediction widget */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  viewport={{ once: true }}
                  className="glass-premium rounded-xl p-5 border border-primary-foreground/10"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Target className="w-4 h-4 text-primary" />
                    <span className="font-display text-xs tracking-[0.2em] text-primary-foreground/80">🎯 PREDICT THIS MATCH — No signup needed!</span>
                  </div>
                  <PredictionCard
                    fixtureId={nextMatch.id}
                    homeTeam={nextMatch.home_team}
                    awayTeam={nextMatch.away_team}
                    matchDate={nextMatch.date}
                    compact
                  />
                </motion.div>
              </div>
            </motion.div>
          ) : null}

          <div className="space-y-4">
            <h3 className="font-display text-lg text-foreground mb-3 flex items-center gap-2">
              <div className="w-1 h-5 bg-primary rounded-full" />
              Recent Results
            </h3>
            {isLoading ? [1,2,3].map(i => <Skeleton key={i} className="h-24 w-full rounded-xl" />) :
              recentResults.map((r, i) => {
                const isDynamo = r.home_team === "FC Dynamo" || r.away_team === "FC Dynamo";
                const score = r.score?.split("-").map(Number) || [0, 0];
                const isWin = isDynamo && ((r.home_team === "FC Dynamo" && score[0] > score[1]) || (r.away_team === "FC Dynamo" && score[1] > score[0]));
                const isDraw = score[0] === score[1];
                
                return (
                  <motion.div
                    key={r.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="premium-card-glow p-5 relative"
                  >
                    {/* Win/Loss indicator */}
                    <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-xl ${isWin ? "bg-green-500" : isDraw ? "bg-dynamo-gold" : "bg-muted-foreground/30"}`} />
                    
                    <div className="flex items-center justify-between pl-3">
                      <div className="text-sm">
                        <p className="text-card-foreground font-display tracking-wide">{r.home_team}</p>
                        <p className="text-muted-foreground text-xs mt-0.5">vs {r.away_team}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-accent text-3xl text-primary tracking-wider">{r.score}</p>
                        {r.pen_score && <p className="text-[10px] text-primary/80 font-display">{r.pen_score} pens</p>}
                        <p className="text-[10px] text-muted-foreground mt-0.5">{r.date}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
          </div>
        </div>

        <Link to="/fixtures" className="md:hidden flex items-center justify-center gap-2 text-primary font-display text-sm tracking-wide mt-10 hover:gap-3 transition-all">
          Full Schedule <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
};

export default UpcomingFixtures;
