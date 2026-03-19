import { useState } from "react";
import { motion } from "framer-motion";
import { Filter, Users, Zap } from "lucide-react";
import PlayerCard, { type Player } from "@/components/PlayerCard";
import { usePlayers, type PlayerRow } from "@/hooks/use-supabase-data";
import { CardSkeleton, ErrorState, EmptyState } from "@/components/LoadingStates";

const positions = ["All", "Forward", "Midfielder", "Defender", "Goalkeeper"];

function mapPlayer(p: PlayerRow): Player {
  if (p.is_key_player) {
    return {
      id: p.id as any,
      name: p.name,
      position: p.position,
      number: p.number,
      nationality: p.nationality || "Kenyan",
      dob: p.dob || undefined,
      height: p.height || undefined,
      bio: p.bio,
      highlight: p.highlight || undefined,
      goals: p.goals,
      assists: p.assists,
      appearances: p.appearances,
      cleanSheets: p.clean_sheets,
      badges: p.badges,
      nickname: p.nickname || undefined,
      image: p.image || undefined,
      detailed: true,
    };
  }
  return {
    id: p.id as any,
    name: p.name,
    position: p.position,
    number: p.number,
    bio: p.bio,
    goals: p.goals,
    assists: p.assists,
    nickname: p.nickname || undefined,
    image: p.image || undefined,
  };
}

const Squad = () => {
  const [filter, setFilter] = useState("All");
  const { data: players, isLoading, error } = usePlayers();

  const mapped = players?.map(mapPlayer) || [];
  const filtered = filter === "All" ? mapped : mapped.filter((p) => p.position === filter);

  return (
    <main>
      {/* Cinematic Hero */}
      <section className="page-hero">
        <div className="absolute inset-0">
          <img src="https://res.cloudinary.com/dbwfwuctp/image/upload/teaminhomekits_aa5dkm.jpg" alt="FC Dynamo team in home kits" className="w-full h-full object-cover" />
          <div className="page-hero-overlay" />
          {/* Cinematic grain */}
          <div className="absolute inset-0 noise-overlay opacity-40" />
          {/* Bottom glow */}
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="red-line-wide" />
              <span className="font-accent text-primary text-sm tracking-[0.3em]">2025/2026 SEASON</span>
            </div>
            <h1 className="font-display text-6xl md:text-8xl text-primary-foreground text-shadow-hero leading-[0.9]">
              The <span className="text-gradient-ember">Squad</span>
            </h1>
            <p className="text-primary-foreground/50 mt-4 text-lg font-body max-w-xl">
              FKF Division One Zone B · {players?.length || "..."} Players · <em className="text-primary-foreground/30">Akili ya Ushindi!</em>
            </p>
          </motion.div>

          {/* Quick stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex gap-6 mt-8"
          >
            {[
              { icon: Users, label: "Players", value: players?.length || "..." },
              { icon: Zap, label: "Key Players", value: players?.filter(p => p.is_key_player).length || 0 },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-2 glass-dark px-4 py-2 rounded-full">
                <s.icon className="w-3.5 h-3.5 text-primary" />
                <span className="font-display text-xs text-primary-foreground/70 tracking-wider">{s.value} {s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background relative">
        {/* Decorative top glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 relative">
          {/* Filter bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mb-12 flex-wrap"
          >
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mr-1">
              <Filter className="w-4 h-4 text-primary" />
            </div>
            {positions.map((pos) => (
              <button
                key={pos}
                onClick={() => setFilter(pos)}
                className={`px-5 py-2.5 text-sm font-display tracking-wide rounded-full transition-all duration-300 ${
                  filter === pos
                    ? "bg-primary text-primary-foreground shadow-glow"
                    : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80 hover:shadow-card"
                }`}
              >
                {pos}
                <span className="ml-1.5 text-xs opacity-60">
                  ({pos === "All" ? mapped.length : mapped.filter(p => p.position === pos).length})
                </span>
              </button>
            ))}
          </motion.div>

          {isLoading && <CardSkeleton count={9} />}
          {error && <ErrorState message="Failed to load squad data" />}
          {!isLoading && !error && filtered.length === 0 && <EmptyState message="No players found" />}

          {!isLoading && !error && (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((player, i) => (
                <PlayerCard key={player.id} player={player} index={i} />
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Squad;
