import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useFixtures } from "@/hooks/use-supabase-data";

const MatchCountdown = () => {
  const { data: fixtures } = useFixtures();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  const nextMatch = fixtures
    ?.filter((f) => f.status === "scheduled")
    ?.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())?.[0];

  useEffect(() => {
    if (!nextMatch) return;

    const target = new Date(`${nextMatch.date}T${nextMatch.time?.replace(/\s*(AM|PM)/i, (_, p) => ` ${p}`) || "15:00"}`);

    const update = () => {
      const diff = target.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [nextMatch]);

  if (!nextMatch) return null;

  const blocks = [
    { label: "Days", value: timeLeft.days },
    { label: "Hrs", value: timeLeft.hours },
    { label: "Min", value: timeLeft.minutes },
    { label: "Sec", value: timeLeft.seconds },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="premium-card-glow p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-4 h-4 text-primary" />
        <h4 className="font-display text-sm tracking-wider text-foreground">Next Match Countdown</h4>
      </div>

      <p className="font-display text-lg text-foreground mb-1">
        {nextMatch.home_team} vs {nextMatch.away_team}
      </p>
      <p className="text-xs text-muted-foreground flex items-center gap-1 mb-4">
        <MapPin className="w-3 h-3" /> {nextMatch.venue} · {nextMatch.date}
      </p>

      <div className="grid grid-cols-4 gap-2 mb-4">
        {blocks.map((b) => (
          <div key={b.label} className="text-center bg-muted/50 rounded-lg py-3">
            <span className="font-accent text-2xl text-primary">{String(b.value).padStart(2, "0")}</span>
            <span className="block text-[10px] text-muted-foreground font-display tracking-wider mt-0.5">{b.label}</span>
          </div>
        ))}
      </div>

      <Link
        to="/fixtures"
        className="block text-center text-xs font-display tracking-wider text-primary hover:text-accent transition-colors"
      >
        View Fixtures →
      </Link>
    </motion.div>
  );
};

export default MatchCountdown;
