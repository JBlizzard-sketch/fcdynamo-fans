import { motion } from "framer-motion";
import { 
  Target, Flame, Zap, Trophy, Star, Crown, 
  Crosshair, TrendingUp, Award, Sparkles, Shield, Eye 
} from "lucide-react";
import { type PredictionRow } from "@/hooks/use-predictions";
import { type FixtureRow } from "@/hooks/use-supabase-data";

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;  // tailwind bg class token
  earned: boolean;
  progress?: string;
}

export function computeBadges(
  predictions: PredictionRow[],
  fixtures?: FixtureRow[]
): Badge[] {
  const scored = predictions.filter(p => p.points_awarded !== null);
  const exact = scored.filter(p => p.points_awarded === 3);
  const correct = scored.filter(p => (p.points_awarded ?? 0) >= 1);
  const totalPoints = scored.reduce((s, p) => s + (p.points_awarded ?? 0), 0);

  // Calculate streaks (correct result or better, ordered by fixture date)
  let currentStreak = 0;
  let maxStreak = 0;
  if (fixtures) {
    const fixtureMap = new Map(fixtures.map(f => [f.id, f]));
    const sortedScored = [...scored].sort((a, b) => {
      const fa = fixtureMap.get(a.fixture_id);
      const fb = fixtureMap.get(b.fixture_id);
      return (fa?.date ?? "").localeCompare(fb?.date ?? "");
    });
    let streak = 0;
    for (const p of sortedScored) {
      if ((p.points_awarded ?? 0) >= 1) {
        streak++;
        maxStreak = Math.max(maxStreak, streak);
      } else {
        streak = 0;
      }
    }
    currentStreak = streak;
  }

  return [
    {
      id: "first_prediction",
      name: "First Blood",
      description: "Made your first prediction",
      icon: Target,
      color: "bg-primary/20 text-primary",
      earned: predictions.length >= 1,
      progress: predictions.length >= 1 ? undefined : `${predictions.length}/1`,
    },
    {
      id: "first_exact",
      name: "Bullseye!",
      description: "Got your first exact score prediction",
      icon: Crosshair,
      color: "bg-green-500/20 text-green-400",
      earned: exact.length >= 1,
      progress: exact.length >= 1 ? undefined : "Predict exact scores",
    },
    {
      id: "five_predictions",
      name: "Regular",
      description: "Made 5 predictions",
      icon: Star,
      color: "bg-yellow-500/20 text-yellow-400",
      earned: predictions.length >= 5,
      progress: predictions.length < 5 ? `${predictions.length}/5` : undefined,
    },
    {
      id: "ten_predictions",
      name: "Dedicated Fan",
      description: "Made 10 predictions",
      icon: Shield,
      color: "bg-blue-500/20 text-blue-400",
      earned: predictions.length >= 10,
      progress: predictions.length < 10 ? `${predictions.length}/10` : undefined,
    },
    {
      id: "streak_3",
      name: "On Fire! 🔥",
      description: "3 correct predictions in a row",
      icon: Flame,
      color: "bg-orange-500/20 text-orange-400",
      earned: maxStreak >= 3,
      progress: maxStreak < 3 ? `Best: ${maxStreak}/3` : undefined,
    },
    {
      id: "streak_5",
      name: "Unstoppable!",
      description: "5 correct predictions in a row",
      icon: Zap,
      color: "bg-purple-500/20 text-purple-400",
      earned: maxStreak >= 5,
      progress: maxStreak < 5 ? `Best: ${maxStreak}/5` : undefined,
    },
    {
      id: "sharp_shooter",
      name: "Sharp Shooter",
      description: "3+ exact score predictions",
      icon: Sparkles,
      color: "bg-emerald-500/20 text-emerald-400",
      earned: exact.length >= 3,
      progress: exact.length < 3 ? `${exact.length}/3 exact` : undefined,
    },
    {
      id: "oracle",
      name: "The Oracle",
      description: "5+ exact score predictions",
      icon: Eye,
      color: "bg-indigo-500/20 text-indigo-400",
      earned: exact.length >= 5,
      progress: exact.length < 5 ? `${exact.length}/5 exact` : undefined,
    },
    {
      id: "points_25",
      name: "Rising Star",
      description: "Earned 25+ total points",
      icon: TrendingUp,
      color: "bg-cyan-500/20 text-cyan-400",
      earned: totalPoints >= 25,
      progress: totalPoints < 25 ? `${totalPoints}/25 pts` : undefined,
    },
    {
      id: "points_50",
      name: "Elite Predictor",
      description: "Earned 50+ total points",
      icon: Award,
      color: "bg-amber-500/20 text-amber-400",
      earned: totalPoints >= 50,
      progress: totalPoints < 50 ? `${totalPoints}/50 pts` : undefined,
    },
    {
      id: "points_100",
      name: "Century Legend",
      description: "Earned 100+ total points",
      icon: Crown,
      color: "bg-primary/20 text-primary",
      earned: totalPoints >= 100,
      progress: totalPoints < 100 ? `${totalPoints}/100 pts` : undefined,
    },
    {
      id: "perfect_month",
      name: "Perfect Season",
      description: "20+ predictions made this season",
      icon: Trophy,
      color: "bg-yellow-600/20 text-yellow-500",
      earned: predictions.length >= 20,
      progress: predictions.length < 20 ? `${predictions.length}/20` : undefined,
    },
  ];
}

interface AchievementBadgesProps {
  predictions: PredictionRow[];
  fixtures?: FixtureRow[];
  compact?: boolean;
}

const AchievementBadges = ({ predictions, fixtures, compact }: AchievementBadgesProps) => {
  const badges = computeBadges(predictions, fixtures);
  const earned = badges.filter(b => b.earned);
  const locked = badges.filter(b => !b.earned);

  if (compact) {
    // Show only earned badges in a compact row
    if (earned.length === 0) return null;
    return (
      <div className="flex flex-wrap gap-2">
        {earned.map((badge) => (
          <motion.div
            key={badge.id}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full ${badge.color} text-xs font-display tracking-wider`}
            title={badge.description}
          >
            <badge.icon className="w-3 h-3" />
            {badge.name}
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <div>
      {/* Earned badges */}
      {earned.length > 0 && (
        <div className="mb-8">
          <h3 className="font-display text-lg text-foreground mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" />
            Earned Badges ({earned.length}/{badges.length})
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {earned.map((badge, i) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: i * 0.06, type: "spring", stiffness: 300 }}
                className="premium-card-glow p-4 text-center group hover:scale-105 transition-transform"
              >
                <div className={`w-12 h-12 rounded-xl ${badge.color} flex items-center justify-center mx-auto mb-3 group-hover:shadow-glow transition-shadow`}>
                  <badge.icon className="w-6 h-6" />
                </div>
                <p className="font-display text-sm text-foreground">{badge.name}</p>
                <p className="text-[10px] text-muted-foreground mt-1">{badge.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Locked badges */}
      {locked.length > 0 && (
        <div>
          <h3 className="font-display text-lg text-muted-foreground mb-4 flex items-center gap-2">
            🔒 Next Badges
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {locked.map((badge, i) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 + i * 0.04 }}
                className="rounded-xl border border-border/50 bg-muted/20 p-4 text-center opacity-60 hover:opacity-80 transition-opacity"
              >
                <div className="w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center mx-auto mb-3">
                  <badge.icon className="w-6 h-6 text-muted-foreground/40" />
                </div>
                <p className="font-display text-sm text-muted-foreground">{badge.name}</p>
                <p className="text-[10px] text-muted-foreground/60 mt-1">{badge.description}</p>
                {badge.progress && (
                  <p className="text-[10px] text-primary/60 font-display tracking-wider mt-2">{badge.progress}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AchievementBadges;
