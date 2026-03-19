import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Trophy, ArrowRight, User, Target } from "lucide-react";
import { useLeaderboard } from "@/hooks/use-predictions";
import { useFixtures } from "@/hooks/use-supabase-data";
import { Skeleton } from "@/components/ui/skeleton";

const TopPredictors = () => {
  const { data: leaderboard, isLoading } = useLeaderboard();
  const { data: fixtures } = useFixtures();
  const top5 = leaderboard?.slice(0, 5) || [];
  const nextMatch = fixtures?.filter(m => !m.score).sort((a, b) => a.date.localeCompare(b.date))[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <Trophy className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-display text-2xl text-foreground">Top Predictors</h3>
        </div>
        <Link to="/predictions" className="flex items-center gap-1 text-primary font-display text-xs tracking-wide hover:gap-2 transition-all">
          Full Board <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {isLoading ? (
        <Skeleton className="h-64 w-full rounded-xl" />
      ) : top5.length === 0 ? (
        <div className="premium-card-static p-8 text-center">
          <Target className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">No predictions yet — be the first!</p>
          {nextMatch && (
            <Link to="/fixtures" className="inline-block mt-3 text-xs text-primary font-display hover:underline">
              Predict {nextMatch.home_team} vs {nextMatch.away_team} →
            </Link>
          )}
        </div>
      ) : (
        <div className="premium-card-static overflow-hidden">
          <div className="divide-y divide-border/50">
            {top5.map((entry, i) => (
              <div key={entry.user_id} className="flex items-center gap-3 p-4 hover:bg-muted/30 transition-colors">
                <span className={`font-display text-sm w-6 ${i === 0 ? "text-yellow-500" : i === 1 ? "text-gray-400" : i === 2 ? "text-amber-700" : "text-muted-foreground"}`}>
                  {i + 1}
                </span>
                {entry.avatar_url ? (
                  <img src={entry.avatar_url} alt="" className="w-8 h-8 rounded-full object-cover" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                    <User className="w-4 h-4 text-muted-foreground" />
                  </div>
                )}
                <span className="font-display text-sm text-foreground flex-1 truncate">{entry.display_name || "Fan"}</span>
                <span className="font-accent text-primary text-lg">{entry.total_points}</span>
                <span className="text-[10px] text-muted-foreground">pts</span>
              </div>
            ))}
          </div>
          {nextMatch && (
            <div className="p-4 bg-primary/5 border-t border-border/50">
              <Link to="/fixtures" className="flex items-center gap-2 text-xs text-primary font-display tracking-wide hover:gap-3 transition-all">
                <Target className="w-3.5 h-3.5" />
                Predict: {nextMatch.home_team} vs {nextMatch.away_team}
                <ArrowRight className="w-3 h-3 ml-auto" />
              </Link>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default TopPredictors;
