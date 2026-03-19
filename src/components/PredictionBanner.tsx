import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Target, Trophy, ChevronRight, Zap, Users } from "lucide-react";
import { useFixtures } from "@/hooks/use-supabase-data";
import { useLeaderboard } from "@/hooks/use-predictions";

const PredictionBanner = () => {
  const { data: fixtures } = useFixtures();
  const { data: leaderboard } = useLeaderboard();
  const nextMatch = fixtures?.filter(m => !m.score).sort((a, b) => a.date.localeCompare(b.date))[0];
  const totalPredictors = leaderboard?.length || 0;

  if (!nextMatch) return null;

  return (
    <section className="relative overflow-hidden" aria-label="Prediction game CTA">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 noise-overlay opacity-30" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-foreground/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-foreground/3 rounded-full translate-y-1/2 -translate-x-1/3" />

      <div className="relative container mx-auto px-4 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Left: Icon + text */}
          <div className="flex-1 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full glass-premium"
            >
              <Zap className="w-3.5 h-3.5 text-primary-foreground" />
              <span className="font-display text-[10px] tracking-[0.3em] text-primary-foreground/80">NEW — FAN GAME</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="font-display text-3xl md:text-5xl text-primary-foreground leading-[0.95] mb-4"
            >
              Predict the Score,<br />
              <span className="text-primary-foreground/60">Win Bragging Rights 🎯</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="text-primary-foreground/60 text-sm md:text-base max-w-md mb-6"
            >
              No signup needed! Predict match scores, earn points (3 for exact, 1 for correct result), and climb the season leaderboard.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 justify-center md:justify-start flex-wrap"
            >
              <Link
                to="/fixtures"
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-primary-foreground text-secondary font-display text-sm tracking-wider rounded-xl hover:scale-105 transition-all duration-300 shadow-elevated"
              >
                <Target className="w-4 h-4" />
                Predict Now
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/predictions"
                className="inline-flex items-center gap-2 px-6 py-3.5 glass-premium text-primary-foreground/80 font-display text-sm tracking-wider rounded-xl hover:bg-primary-foreground/10 transition-colors"
              >
                <Trophy className="w-4 h-4" />
                Leaderboard
              </Link>
            </motion.div>

            {totalPredictors > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="flex items-center gap-2 mt-5 justify-center md:justify-start"
              >
                <Users className="w-3.5 h-3.5 text-primary-foreground/40" />
                <span className="text-xs text-primary-foreground/40 font-display tracking-wide">
                  {totalPredictors} fan{totalPredictors !== 1 ? "s" : ""} already predicting
                </span>
              </motion.div>
            )}
          </div>

          {/* Right: Next match card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="w-full md:w-auto"
          >
            <div className="glass-premium rounded-2xl p-6 md:p-8 border border-primary-foreground/10 min-w-[280px]">
              <p className="text-[10px] text-primary-foreground/50 font-display tracking-[0.3em] mb-4">NEXT MATCH</p>
              <div className="text-center mb-4">
                <p className="font-accent text-2xl md:text-3xl text-primary-foreground tracking-wider leading-tight">
                  {nextMatch.home_team}
                </p>
                <p className="font-accent text-primary-foreground/30 text-lg my-2">VS</p>
                <p className="font-accent text-2xl md:text-3xl text-primary-foreground tracking-wider leading-tight">
                  {nextMatch.away_team}
                </p>
              </div>
              <div className="flex items-center justify-center gap-4 text-[10px] text-primary-foreground/40 font-display tracking-wider">
                <span>{nextMatch.date}</span>
                <span>·</span>
                <span>{nextMatch.time}</span>
              </div>
              <div className="mt-5 pt-4 border-t border-primary-foreground/10 text-center">
                <div className="flex items-center justify-center gap-3">
                  <div className="text-center">
                    <span className="font-accent text-2xl text-primary-foreground">3</span>
                    <p className="text-[8px] text-primary-foreground/40 font-display tracking-wider">EXACT</p>
                  </div>
                  <div className="w-px h-8 bg-primary-foreground/10" />
                  <div className="text-center">
                    <span className="font-accent text-2xl text-primary-foreground">1</span>
                    <p className="text-[8px] text-primary-foreground/40 font-display tracking-wider">RESULT</p>
                  </div>
                  <div className="w-px h-8 bg-primary-foreground/10" />
                  <div className="text-center">
                    <span className="font-accent text-2xl text-primary-foreground">0</span>
                    <p className="text-[8px] text-primary-foreground/40 font-display tracking-wider">WRONG</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PredictionBanner;
