import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, MapPin, ChevronRight, Trophy, Clock } from "lucide-react";
import { useFixtures } from "@/hooks/use-supabase-data";
import { Badge } from "@/components/ui/badge";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";

const statusColors: Record<string, string> = {
  scheduled: "bg-primary/15 text-primary border-primary/30",
  live: "bg-green-500/15 text-green-500 border-green-500/30 animate-pulse",
  completed: "bg-muted text-muted-foreground border-border",
};

const FixturesCarousel = () => {
  const { data: fixtures } = useFixtures();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

  useEffect(() => {
    if (!emblaApi) return;
    const timer = setInterval(() => emblaApi.scrollNext(), 4500);
    return () => clearInterval(timer);
  }, [emblaApi]);

  const upcoming = fixtures?.filter(f => !f.score && f.status !== "completed").sort((a, b) => a.date.localeCompare(b.date)).slice(0, 8) || [];
  const recent = fixtures?.filter(f => f.score).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4) || [];
  const allFixtures = [...upcoming, ...recent];

  if (allFixtures.length === 0) return null;

  return (
    <section className="section-padding bg-muted/30 overflow-hidden" aria-label="Fixtures carousel">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="red-line mb-4" />
            <h3 className="font-display text-3xl md:text-4xl text-foreground flex items-center gap-3">
              <Calendar className="w-7 h-7 text-primary" />
              Fixtures & Results
            </h3>
          </div>
          <Link to="/fixtures" className="flex items-center gap-1 text-primary font-display text-sm tracking-wide hover:gap-2 transition-all">
            All Fixtures <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4">
            {allFixtures.map((fixture, i) => {
              const isCompleted = !!fixture.score;
              const isLive = fixture.status === "live";
              return (
                <motion.div
                  key={fixture.id}
                  className="flex-[0_0_300px] md:flex-[0_0_340px] min-w-0"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Link to="/fixtures" className="block premium-card p-5 h-full hover:border-primary/30 transition-all group">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline" className={`text-[10px] font-display ${statusColors[fixture.status || "scheduled"]}`}>
                        {isLive ? "🔴 LIVE" : isCompleted ? "FT" : fixture.date}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground font-display">{fixture.competition}</span>
                    </div>

                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex-1 text-center">
                        <p className={`font-display text-sm ${fixture.home_team === "FC Dynamo" ? "text-primary font-bold" : "text-foreground"}`}>
                          {fixture.home_team}
                        </p>
                      </div>
                      <div className="px-3 py-2 rounded-xl bg-muted/50 min-w-[60px] text-center">
                        {isCompleted ? (
                          <span className="font-display text-lg text-foreground">{fixture.score}</span>
                        ) : (
                          <span className="font-display text-sm text-muted-foreground">
                            {fixture.time || "TBD"}
                          </span>
                        )}
                      </div>
                      <div className="flex-1 text-center">
                        <p className={`font-display text-sm ${fixture.away_team === "FC Dynamo" ? "text-primary font-bold" : "text-foreground"}`}>
                          {fixture.away_team}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span>{fixture.venue}</span>
                    </div>

                    {!isCompleted && (
                      <div className="mt-3 text-center">
                        <span className="text-[10px] font-display text-primary tracking-wider group-hover:underline">
                          PREDICT THIS MATCH →
                        </span>
                      </div>
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FixturesCarousel;
