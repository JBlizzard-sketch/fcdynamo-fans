import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Target, Ticket, Trophy, Zap, ChevronRight } from "lucide-react";
import { useFixtures } from "@/hooks/use-supabase-data";

const HomePredictTickets = () => {
  const { data: fixtures } = useFixtures();
  const nextMatch = fixtures?.filter(f => !f.score).sort((a, b) => a.date.localeCompare(b.date))[0];

  return (
    <section className="section-padding bg-muted/30" aria-label="Predict & Tickets">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Prediction Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative overflow-hidden rounded-2xl border border-primary/30 shadow-elevated h-full">
              <div className="absolute inset-0 gradient-hero" />
              <div className="absolute inset-0 noise-overlay opacity-30" />
              <div className="relative p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
                    <Target className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-primary-foreground">🎯 Predict & Win!</h3>
                    <p className="text-xs text-primary-foreground/60">No signup required</p>
                  </div>
                </div>
                {nextMatch && (
                  <div className="glass rounded-xl p-3 mb-4">
                    <p className="text-xs text-primary-foreground/50 font-display tracking-wider mb-1">NEXT MATCH</p>
                    <p className="font-accent text-lg text-primary-foreground">{nextMatch.home_team} vs {nextMatch.away_team}</p>
                    <p className="text-[10px] text-primary-foreground/40 mt-1">{nextMatch.date} · {nextMatch.venue}</p>
                  </div>
                )}
                <p className="text-xs text-primary-foreground/70 mb-5">
                  Exact score = <span className="text-primary-foreground font-bold">3pts</span>, correct result = <span className="text-primary-foreground font-bold">1pt</span>. Climb the leaderboard! 🏆
                </p>
                <div className="flex gap-2">
                  <Link
                    to="/fixtures"
                    className="flex-1 text-center py-3 bg-primary-foreground text-secondary font-display text-sm tracking-wider rounded-xl hover:bg-primary-foreground/90 transition-colors shadow-glow"
                  >
                    Predict Now →
                  </Link>
                  <Link
                    to="/predictions"
                    className="flex items-center justify-center gap-1.5 px-4 py-3 glass rounded-xl text-primary-foreground/80 font-display text-xs tracking-wider hover:bg-primary-foreground/10 transition-colors"
                  >
                    <Trophy className="w-3.5 h-3.5" />
                    Board
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Tickets Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="premium-card p-8 h-full flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Ticket className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-foreground">🎫 Match Tickets</h3>
                  <p className="text-xs text-muted-foreground">Mkapa Stadium Home Games</p>
                </div>
              </div>
              {nextMatch && (
                <div className="bg-muted/50 rounded-xl p-3 mb-4">
                  <p className="text-xs text-muted-foreground font-display tracking-wider mb-1">UPCOMING</p>
                  <p className="font-display text-foreground">{nextMatch.home_team} vs {nextMatch.away_team}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">{nextMatch.date} · {nextMatch.venue}</p>
                </div>
              )}
              <p className="text-sm text-muted-foreground mb-5 flex-1">
                Secure your seat — don't miss the action at Mkapa Stadium! 🔴⚫
              </p>
              <Link
                to="/tickets"
                className="block w-full text-center py-3 bg-primary text-primary-foreground font-display text-sm tracking-wider rounded-xl hover:bg-accent transition-colors shadow-glow"
              >
                Buy Tickets Now →
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HomePredictTickets;
