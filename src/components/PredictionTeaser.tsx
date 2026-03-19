import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Target, X, Trophy, Zap } from "lucide-react";
import { useFixtures } from "@/hooks/use-supabase-data";
import { useMyPrediction } from "@/hooks/use-predictions";

const PredictionTeaser = () => {
  const [visible, setVisible] = useState(false);
  const { data: fixtures } = useFixtures();

  const nextMatch = fixtures?.filter(m => !m.score).sort((a, b) => a.date.localeCompare(b.date))[0];
  const prediction = useMyPrediction(nextMatch?.id || "");
  const alreadyPredicted = !!prediction;

  useEffect(() => {
    const dismissed = sessionStorage.getItem("prediction-teaser-dismissed");
    if (dismissed) return;
    // Show after 12s (after ticket teaser at 5s)
    const timer = setTimeout(() => setVisible(true), 12000);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem("prediction-teaser-dismissed", "1");
  };

  // Don't show if no upcoming match or already predicted
  if (!nextMatch || alreadyPredicted) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 80, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed bottom-20 left-4 right-4 sm:left-6 sm:right-auto sm:w-96 z-40"
        >
          <div className="relative overflow-hidden rounded-2xl border border-primary/30 shadow-elevated">
            {/* Animated gradient background */}
            <div className="absolute inset-0 gradient-hero" />
            <div className="absolute inset-0 noise-overlay opacity-30" />
            
            <div className="relative p-5">
              <button onClick={dismiss} className="absolute top-3 right-3 text-primary-foreground/40 hover:text-primary-foreground transition-colors z-10" aria-label="Dismiss">
                <X className="w-4 h-4" />
              </button>

              {/* Pulsing icon */}
              <div className="flex items-start gap-4 mb-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center">
                    <Target className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full flex items-center justify-center animate-bounce">
                    <Zap className="w-2.5 h-2.5 text-primary-foreground" />
                  </div>
                </div>
                <div>
                  <p className="font-display text-sm text-primary-foreground tracking-wider">🎯 PREDICT & WIN!</p>
                  <p className="text-[11px] text-primary-foreground/60 mt-0.5">No signup required</p>
                </div>
              </div>

              <div className="glass rounded-xl p-3 mb-4">
                <p className="text-xs text-primary-foreground/50 font-display tracking-wider mb-1">NEXT MATCH</p>
                <p className="font-accent text-lg text-primary-foreground tracking-wider">
                  {nextMatch.home_team} vs {nextMatch.away_team}
                </p>
                <p className="text-[10px] text-primary-foreground/40 mt-1">{nextMatch.date} · {nextMatch.venue}</p>
              </div>

              <p className="text-xs text-primary-foreground/70 mb-4">
                Predict the score → earn <span className="text-primary-foreground font-bold">3pts</span> for exact, <span className="text-primary-foreground font-bold">1pt</span> for correct result. Climb the leaderboard! 🏆
              </p>

              <div className="flex gap-2">
                <Link
                  to="/fixtures"
                  onClick={dismiss}
                  className="flex-1 text-center py-3 bg-primary-foreground text-secondary font-display text-sm tracking-wider rounded-xl hover:bg-primary-foreground/90 transition-colors shadow-glow"
                >
                  Predict Now →
                </Link>
                <Link
                  to="/predictions"
                  onClick={dismiss}
                  className="flex items-center justify-center gap-1.5 px-4 py-3 glass rounded-xl text-primary-foreground/80 font-display text-xs tracking-wider hover:bg-primary-foreground/10 transition-colors"
                >
                  <Trophy className="w-3.5 h-3.5" />
                  Board
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PredictionTeaser;
