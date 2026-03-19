import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Radio, Target, BarChart3, MessageSquare, ArrowLeft,
  Zap, Shield, AlertTriangle, ArrowRightLeft, CircleDot
} from "lucide-react";
import { useLiveFixture, useMatchEvents, useMatchCommentary, useMatchStats, useRealtimeMatch } from "@/hooks/use-live-match";
import { Skeleton } from "@/components/ui/skeleton";

const eventIcons: Record<string, React.ReactNode> = {
  goal: <Target className="w-4 h-4 text-primary" />,
  penalty: <CircleDot className="w-4 h-4 text-primary" />,
  own_goal: <Target className="w-4 h-4 text-destructive" />,
  yellow_card: <div className="w-3.5 h-5 rounded-sm bg-[hsl(48,96%,53%)]" />,
  red_card: <div className="w-3.5 h-5 rounded-sm bg-destructive" />,
  substitution: <ArrowRightLeft className="w-4 h-4 text-accent" />,
  assist: <Zap className="w-4 h-4 text-accent" />,
};

const StatBar = ({ label, home, away }: { label: string; home: number; away: number }) => {
  const total = home + away || 1;
  return (
    <div className="mb-4">
      <div className="flex items-center justify-between text-sm mb-1.5">
        <span className="font-display text-foreground">{home}</span>
        <span className="text-muted-foreground text-xs font-display tracking-wider">{label}</span>
        <span className="font-display text-foreground">{away}</span>
      </div>
      <div className="flex h-2 rounded-full overflow-hidden bg-muted gap-0.5">
        <motion.div
          className="gradient-ember rounded-l-full"
          initial={{ width: 0 }}
          animate={{ width: `${(home / total) * 100}%` }}
          transition={{ duration: 0.8 }}
        />
        <motion.div
          className="bg-muted-foreground/40 rounded-r-full"
          initial={{ width: 0 }}
          animate={{ width: `${(away / total) * 100}%` }}
          transition={{ duration: 0.8 }}
        />
      </div>
    </div>
  );
};

const LiveMatch = () => {
  const [tab, setTab] = useState<"timeline" | "stats" | "commentary">("timeline");
  const { data: fixture, isLoading: fixtureLoading } = useLiveFixture();
  useRealtimeMatch(fixture?.id);
  const { data: events } = useMatchEvents(fixture?.id);
  const { data: commentary } = useMatchCommentary(fixture?.id);
  const { data: stats } = useMatchStats(fixture?.id);

  const goals = events?.filter(e => ["goal", "penalty", "own_goal"].includes(e.event_type)) || [];
  const homeGoals = goals.filter(g => g.team === fixture?.home_team);
  const awayGoals = goals.filter(g => g.team === fixture?.away_team);

  if (fixtureLoading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-20">
          <Skeleton className="h-96 rounded-2xl" />
        </div>
      </main>
    );
  }

  if (!fixture) {
    return (
      <main className="min-h-screen bg-background">
        <section className="page-hero">
          <div className="absolute inset-0">
            <div className="w-full h-full bg-gradient-to-br from-secondary via-secondary to-background" />
            <div className="absolute inset-0 noise-overlay opacity-40" />
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
          </div>
          <div className="container mx-auto px-4 relative z-10 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="w-20 h-20 rounded-2xl bg-muted/50 flex items-center justify-center mx-auto mb-6">
                <Radio className="w-10 h-10 text-muted-foreground" />
              </div>
              <h1 className="font-display text-5xl md:text-7xl text-primary-foreground mb-4">No Live Match</h1>
              <p className="text-primary-foreground/50 text-lg mb-8">Check back when FC Dynamo takes the field!</p>
              <Link to="/fixtures" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-display text-sm tracking-wider rounded-lg hover:bg-accent transition-colors shadow-glow">
                <ArrowLeft className="w-4 h-4" /> View Fixtures
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
    );
  }

  const tabs = [
    { key: "timeline" as const, label: "Timeline", icon: <Target className="w-4 h-4" /> },
    { key: "stats" as const, label: "Stats", icon: <BarChart3 className="w-4 h-4" /> },
    { key: "commentary" as const, label: "Commentary", icon: <MessageSquare className="w-4 h-4" /> },
  ];

  return (
    <main className="min-h-screen bg-background">
      {/* Cinematic hero scoreboard */}
      <section className="relative pt-8 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="w-full h-full bg-gradient-to-br from-secondary via-[hsl(var(--secondary)/0.9)] to-background" />
          <div className="absolute inset-0 noise-overlay opacity-30" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-1 gradient-ember animate-pulse" />

        <div className="container mx-auto px-4 relative z-10">
          {/* Back + Live badge */}
          <div className="flex items-center justify-between mb-8">
            <Link to="/fixtures" className="flex items-center gap-2 text-primary-foreground/60 hover:text-primary transition-colors font-display text-sm">
              <ArrowLeft className="w-4 h-4" /> Fixtures
            </Link>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Radio className="w-4 h-4 text-primary" />
                <div className="absolute inset-0 animate-ping"><Radio className="w-4 h-4 text-primary opacity-40" /></div>
              </div>
              <span className="font-accent text-primary text-sm tracking-[0.3em]">LIVE</span>
            </div>
          </div>

          {/* Competition badge */}
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full font-display text-xs tracking-wider">
              <Shield className="w-3.5 h-3.5" /> {fixture.competition}
            </span>
          </div>

          {/* Scoreboard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 text-center">
                <p className={`font-display text-2xl md:text-4xl mb-2 ${fixture.home_team === "FC Dynamo" ? "text-primary" : "text-primary-foreground"}`}>
                  {fixture.home_team}
                </p>
                <div className="flex flex-col items-center gap-0.5">
                  {homeGoals.map(g => (
                    <span key={g.id} className="text-[10px] text-primary-foreground/50">
                      ⚽ {g.player_name} {g.minute}'
                    </span>
                  ))}
                </div>
              </div>
              <div className="px-8 text-center">
                <div className="glass-dark rounded-2xl px-8 py-5 border border-primary/30">
                  <p className="font-accent text-6xl md:text-8xl text-primary-foreground tracking-wider">
                    {fixture.score || "0 - 0"}
                  </p>
                </div>
                {fixture.pen_score && (
                  <p className="mt-2 text-xs text-primary font-display tracking-wider">PENS: {fixture.pen_score}</p>
                )}
              </div>
              <div className="flex-1 text-center">
                <p className={`font-display text-2xl md:text-4xl mb-2 ${fixture.away_team === "FC Dynamo" ? "text-primary" : "text-primary-foreground"}`}>
                  {fixture.away_team}
                </p>
                <div className="flex flex-col items-center gap-0.5">
                  {awayGoals.map(g => (
                    <span key={g.id} className="text-[10px] text-primary-foreground/50">
                      ⚽ {g.player_name} {g.minute}'
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-center text-primary-foreground/40 text-sm mt-6 font-display tracking-wider">
              {fixture.venue} · {fixture.date} · {fixture.time}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tab navigation */}
      <section className="section-padding bg-background relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 relative">
          <div className="flex gap-2 mb-8 justify-center flex-wrap">
            {tabs.map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex items-center gap-2 px-6 py-2.5 font-display text-sm tracking-wide rounded-full transition-all duration-300 ${
                  tab === t.key ? "bg-primary text-primary-foreground shadow-glow" : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Timeline tab */}
            {tab === "timeline" && (
              <motion.div key="timeline" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-2xl mx-auto">
                {!events || events.length === 0 ? (
                  <div className="text-center py-16">
                    <AlertTriangle className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground font-display">No match events yet</p>
                    <p className="text-muted-foreground/50 text-sm mt-1">Events will appear here in real-time</p>
                  </div>
                ) : (
                  <div className="relative">
                    <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />
                    <div className="space-y-1">
                      {events.map((event, i) => (
                        <motion.div
                          key={event.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.03 }}
                          className="flex items-start gap-4 relative"
                        >
                          <div className="w-16 text-right shrink-0">
                            <span className="font-accent text-lg text-primary">{event.minute}'</span>
                          </div>
                          <div className="relative z-10 w-9 h-9 rounded-full bg-card border-2 border-border flex items-center justify-center shrink-0">
                            {eventIcons[event.event_type] || <Zap className="w-4 h-4 text-muted-foreground" />}
                          </div>
                          <div className="premium-card-static flex-1 p-4">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-display text-sm text-foreground">{event.player_name}</span>
                              <span className={`text-[9px] px-2 py-0.5 rounded-full font-display tracking-wider ${
                                event.team === "FC Dynamo" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                              }`}>
                                {event.team}
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground capitalize">
                              {event.event_type.replace(/_/g, " ")}
                              {event.detail && ` · ${event.detail}`}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Stats tab */}
            {tab === "stats" && (
              <motion.div key="stats" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-xl mx-auto">
                {!stats ? (
                  <div className="text-center py-16">
                    <BarChart3 className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground font-display">No stats available yet</p>
                  </div>
                ) : (
                  <div className="premium-card-static p-6 md:p-8">
                    <div className="flex items-center justify-between mb-8">
                      <span className={`font-display text-sm ${fixture.home_team === "FC Dynamo" ? "text-primary" : "text-foreground"}`}>
                        {fixture.home_team}
                      </span>
                      <span className={`font-display text-sm ${fixture.away_team === "FC Dynamo" ? "text-primary" : "text-foreground"}`}>
                        {fixture.away_team}
                      </span>
                    </div>
                    <StatBar label="Possession %" home={stats.home_possession} away={stats.away_possession} />
                    <StatBar label="Shots" home={stats.home_shots} away={stats.away_shots} />
                    <StatBar label="Shots on Target" home={stats.home_shots_on_target} away={stats.away_shots_on_target} />
                    <StatBar label="Corners" home={stats.home_corners} away={stats.away_corners} />
                    <StatBar label="Fouls" home={stats.home_fouls} away={stats.away_fouls} />
                    <StatBar label="Offsides" home={stats.home_offsides} away={stats.away_offsides} />
                  </div>
                )}
              </motion.div>
            )}

            {/* Commentary tab */}
            {tab === "commentary" && (
              <motion.div key="commentary" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-2xl mx-auto">
                {!commentary || commentary.length === 0 ? (
                  <div className="text-center py-16">
                    <MessageSquare className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground font-display">No commentary yet</p>
                    <p className="text-muted-foreground/50 text-sm mt-1">Live text updates will appear here</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {commentary.map((c, i) => (
                      <motion.div
                        key={c.id}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.02 }}
                        className={`premium-card-static p-4 flex items-start gap-4 ${c.is_key_moment ? "border-l-2 border-l-primary" : ""}`}
                      >
                        <div className="w-12 shrink-0 text-center">
                          <span className={`font-accent text-lg ${c.is_key_moment ? "text-primary" : "text-muted-foreground"}`}>
                            {c.minute}'
                          </span>
                        </div>
                        <p className={`text-sm leading-relaxed ${c.is_key_moment ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                          {c.text}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
};

export default LiveMatch;
