import { useState } from "react";
import { motion } from "framer-motion";
import { Target, Check, Edit2, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useMyPrediction, useUpsertPrediction } from "@/hooks/use-predictions";
import { toast } from "@/hooks/use-toast";

interface PredictionCardProps {
  fixtureId: string;
  homeTeam: string;
  awayTeam: string;
  matchDate: string;
  score?: string | null;
  compact?: boolean;
  isFeatured?: boolean;
}

const PredictionCard = ({ fixtureId, homeTeam, awayTeam, matchDate, score, compact, isFeatured }: PredictionCardProps) => {
  const { user } = useAuth();
  const existing = useMyPrediction(fixtureId);
  const upsert = useUpsertPrediction();
  const [home, setHome] = useState<string>("");
  const [away, setAway] = useState<string>("");
  const [editing, setEditing] = useState(false);

  const isPast = new Date(matchDate) < new Date();
  const hasScore = !!score;
  const hasPrediction = !!existing;
  const showForm = !hasPrediction || editing;

  const handleSubmit = () => {
    const h = parseInt(home);
    const a = parseInt(away);
    if (isNaN(h) || isNaN(a) || h < 0 || a < 0) {
      toast({ title: "Enter valid scores", variant: "destructive" });
      return;
    }
    upsert.mutate(
      { fixtureId, predictedHome: h, predictedAway: a, existingId: existing?.id },
      {
        onSuccess: () => {
          setEditing(false);
          toast({ title: existing ? "Prediction updated! 🎯" : "Prediction saved! 🎯" });
        },
        onError: () => toast({ title: "Failed to save prediction", variant: "destructive" }),
      }
    );
  };

  // Show result comparison for completed matches
  if (hasScore && hasPrediction) {
    const pts = existing.points_awarded;
    return (
      <div className={`rounded-xl border border-border/50 bg-muted/30 ${compact ? "p-3" : "p-4"}`}>
        <div className="flex items-center gap-2 mb-2">
          <Target className="w-3.5 h-3.5 text-primary" />
          <span className="font-display text-[10px] tracking-wider text-muted-foreground">YOUR PREDICTION</span>
          {pts !== null && (
            <span className={`ml-auto text-xs font-display px-2 py-0.5 rounded-full ${
              pts === 3 ? "bg-green-500/20 text-green-400" : pts === 1 ? "bg-yellow-500/20 text-yellow-400" : "bg-muted text-muted-foreground"
            }`}>
              {pts === 3 ? "🎯 Exact! +3" : pts === 1 ? "✓ Result +1" : "✗ 0 pts"}
            </span>
          )}
        </div>
        <p className="font-accent text-lg text-foreground tracking-wider">
          {existing.predicted_home} - {existing.predicted_away}
        </p>
      </div>
    );
  }

  // Don't show form for past matches without prediction
  if (isPast && !hasPrediction) return null;

  // Show existing prediction with edit option
  if (hasPrediction && !editing) {
    return (
      <div className={`rounded-xl border border-primary/20 bg-primary/5 ${compact ? "p-3" : "p-4"}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-primary" />
            <span className="font-display text-[10px] tracking-wider text-primary">PREDICTED</span>
          </div>
          {!isPast && (
            <button onClick={() => { setHome(String(existing.predicted_home)); setAway(String(existing.predicted_away)); setEditing(true); }} className="text-muted-foreground hover:text-primary transition-colors">
              <Edit2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <p className="font-accent text-xl text-foreground tracking-wider mt-1">
          {existing.predicted_home} - {existing.predicted_away}
        </p>
        {!user && (
          <Link to="/join" className="flex items-center gap-1 text-[10px] text-primary/70 mt-2 hover:text-primary transition-colors">
            <LogIn className="w-3 h-3" /> Sign up to appear on the leaderboard
          </Link>
        )}
      </div>
    );
  }

  // Prediction form
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      className={`rounded-xl border border-border/50 bg-muted/20 ${compact ? "p-3" : "p-4"}`}
    >
      <div className="flex items-center gap-2 mb-3">
        <Target className="w-3.5 h-3.5 text-primary" />
        <span className="font-display text-[10px] tracking-wider text-muted-foreground">PREDICT THE SCORE</span>
        {isFeatured && (
          <span className="ml-auto px-2 py-0.5 bg-primary/20 text-primary font-display text-[9px] tracking-[0.15em] rounded-full animate-pulse">
            ⭐ 2× POINTS
          </span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <div className="flex-1 text-center">
          <p className="text-[10px] text-muted-foreground font-display tracking-wider mb-1 truncate">{homeTeam}</p>
          <input
            type="number"
            min="0"
            max="20"
            value={home}
            onChange={(e) => setHome(e.target.value)}
            className="w-full text-center bg-background border border-border rounded-lg py-2 font-accent text-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            placeholder="0"
          />
        </div>
        <span className="font-accent text-muted-foreground text-lg mt-4">-</span>
        <div className="flex-1 text-center">
          <p className="text-[10px] text-muted-foreground font-display tracking-wider mb-1 truncate">{awayTeam}</p>
          <input
            type="number"
            min="0"
            max="20"
            value={away}
            onChange={(e) => setAway(e.target.value)}
            className="w-full text-center bg-background border border-border rounded-lg py-2 font-accent text-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            placeholder="0"
          />
        </div>
        <button
          onClick={handleSubmit}
          disabled={upsert.isPending}
          className="mt-4 px-4 py-2.5 bg-primary text-primary-foreground font-display text-xs tracking-wider rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 shadow-glow"
        >
          {upsert.isPending ? "..." : editing ? "Update" : "Predict"}
        </button>
      </div>
      {!user && (
        <p className="text-[10px] text-muted-foreground mt-2">
          Predicting as guest · <Link to="/join" className="text-primary hover:underline">Sign up</Link> to join the leaderboard
        </p>
      )}
    </motion.div>
  );
};

export default PredictionCard;
