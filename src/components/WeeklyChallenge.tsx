import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Zap, Target, Trophy, Star, Clock, Calendar, MapPin } from "lucide-react";
import { useFixtures } from "@/hooks/use-supabase-data";
import { useMyPrediction } from "@/hooks/use-predictions";
import PredictionCard from "@/components/PredictionCard";

const WeeklyChallenge = () => {
  const { data: fixtures } = useFixtures();
  const featured = fixtures?.find(f => (f as any).is_featured && !f.score);
  const prediction = useMyPrediction(featured?.id || "");

  if (!featured) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative overflow-hidden rounded-2xl border-2 border-primary/40 shadow-glow"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-background to-accent/10" />
      <div className="absolute inset-0 noise-overlay opacity-20" />
      <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />

      <div className="relative p-6 md:p-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="relative">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <Star className="w-6 h-6 text-primary" />
            </div>
            <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-primary rounded-full flex items-center justify-center animate-pulse">
              <Zap className="w-3 h-3 text-primary-foreground" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-xl text-foreground">Weekly Challenge</h3>
              <span className="px-2.5 py-0.5 bg-primary/20 text-primary font-display text-[10px] tracking-[0.2em] rounded-full animate-pulse">
                2× POINTS
              </span>
            </div>
            <p className="text-xs text-muted-foreground">Featured match — double points for all predictions!</p>
          </div>
        </div>

        {/* Match info */}
        <div className="glass rounded-xl p-5 mb-5">
          <div className="flex items-center justify-center gap-6 md:gap-12 mb-4">
            <div className="text-center flex-1">
              <p className="font-accent text-2xl md:text-3xl text-foreground leading-tight tracking-wider">
                {featured.home_team}
              </p>
            </div>
            <div className="text-center shrink-0">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                <p className="font-accent text-xl text-primary">VS</p>
              </div>
            </div>
            <div className="text-center flex-1">
              <p className="font-accent text-2xl md:text-3xl text-foreground leading-tight tracking-wider">
                {featured.away_team}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground flex-wrap">
            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{featured.date}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{featured.time}</span>
            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{featured.venue}</span>
          </div>
        </div>

        {/* Scoring breakdown */}
        <div className="flex items-center justify-center gap-6 mb-5">
          <div className="text-center">
            <span className="font-accent text-2xl text-primary">6</span>
            <p className="text-[8px] text-muted-foreground font-display tracking-wider">EXACT</p>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="text-center">
            <span className="font-accent text-2xl text-primary">2</span>
            <p className="text-[8px] text-muted-foreground font-display tracking-wider">RESULT</p>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="text-center">
            <span className="font-accent text-2xl text-muted-foreground">0</span>
            <p className="text-[8px] text-muted-foreground font-display tracking-wider">WRONG</p>
          </div>
        </div>

        {/* Prediction widget */}
        <PredictionCard
          fixtureId={featured.id}
          homeTeam={featured.home_team}
          awayTeam={featured.away_team}
          matchDate={featured.date}
        />

        {prediction && (
          <p className="text-center text-xs text-primary/70 mt-3 font-display tracking-wider">
            ✅ You've entered this week's challenge!
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default WeeklyChallenge;
