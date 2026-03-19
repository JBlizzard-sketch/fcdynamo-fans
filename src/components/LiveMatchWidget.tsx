import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Radio, ChevronRight, Zap } from "lucide-react";
import { useLiveFixture, useMatchEvents, useRealtimeMatch } from "@/hooks/use-live-match";

const LiveMatchWidget = () => {
  const { data: fixture } = useLiveFixture();
  useRealtimeMatch(fixture?.id);
  const { data: events } = useMatchEvents(fixture?.id);

  if (!fixture) return null;

  const goals = events?.filter(e => e.event_type === "goal" || e.event_type === "penalty" || e.event_type === "own_goal") || [];
  const homeGoals = goals.filter(g => g.team === fixture.home_team);
  const awayGoals = goals.filter(g => g.team === fixture.away_team);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
      >
        <Link to="/live" className="block">
          <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-r from-card via-card to-card hover:border-primary/60 transition-all duration-500 group">
            {/* Pulsing live indicator bar */}
            <div className="absolute top-0 left-0 right-0 h-1 gradient-ember animate-pulse" />

            <div className="p-5 md:p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Radio className="w-4 h-4 text-primary" />
                    <div className="absolute inset-0 animate-ping">
                      <Radio className="w-4 h-4 text-primary opacity-50" />
                    </div>
                  </div>
                  <span className="font-accent text-primary text-xs tracking-[0.3em]">LIVE NOW</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground text-xs group-hover:text-primary transition-colors">
                  <span className="font-display">Match Center</span>
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>

              {/* Score */}
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className={`font-display text-lg ${fixture.home_team === "FC Dynamo" ? "text-primary" : "text-foreground"}`}>
                    {fixture.home_team}
                  </p>
                  {homeGoals.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {homeGoals.map(g => (
                        <span key={g.id} className="text-[9px] text-muted-foreground">
                          ⚽ {g.player_name} {g.minute}'
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="px-6 text-center">
                  <div className="bg-secondary rounded-xl px-5 py-3 border border-primary/20">
                    <p className="font-accent text-4xl text-foreground tracking-wider">{fixture.score || "0 - 0"}</p>
                  </div>
                  <div className="flex items-center gap-1 justify-center mt-2">
                    <Zap className="w-3 h-3 text-primary animate-pulse" />
                    <span className="text-[10px] text-primary font-display tracking-wider">{fixture.competition}</span>
                  </div>
                </div>
                <div className="flex-1 text-right">
                  <p className={`font-display text-lg ${fixture.away_team === "FC Dynamo" ? "text-primary" : "text-foreground"}`}>
                    {fixture.away_team}
                  </p>
                  {awayGoals.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1 justify-end">
                      {awayGoals.map(g => (
                        <span key={g.id} className="text-[9px] text-muted-foreground">
                          ⚽ {g.player_name} {g.minute}'
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Venue */}
              <p className="text-center text-[10px] text-muted-foreground mt-3 font-display tracking-wider">
                {fixture.venue} · {fixture.date}
              </p>
            </div>
          </div>
        </Link>
      </motion.div>
    </AnimatePresence>
  );
};

export default LiveMatchWidget;
