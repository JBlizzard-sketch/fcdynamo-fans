import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, Star, Zap } from "lucide-react";
import { usePlayers } from "@/hooks/use-supabase-data";
import { Skeleton } from "@/components/ui/skeleton";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";

const PlayerCarousel = () => {
  const { data: players, isLoading } = usePlayers();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start", dragFree: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    // Auto-scroll
    const timer = setInterval(() => emblaApi.scrollNext(), 3500);
    return () => { clearInterval(timer); emblaApi.off("select", onSelect); };
  }, [emblaApi, onSelect]);

  const allPlayers = players?.filter(p => p.image) || [];

  if (isLoading) {
    return (
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <Skeleton className="h-80 w-full rounded-2xl" />
        </div>
      </section>
    );
  }

  if (allPlayers.length === 0) return null;

  return (
    <section className="section-padding bg-background overflow-hidden" aria-label="Player showcase">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="red-line mb-4" />
            <h3 className="font-display text-3xl md:text-4xl text-foreground flex items-center gap-3">
              <Zap className="w-7 h-7 text-primary" />
              Squad Spotlight
            </h3>
          </div>
          <Link to="/squad" className="flex items-center gap-1 text-primary font-display text-sm tracking-wide hover:gap-2 transition-all">
            Full Squad <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4">
            {allPlayers.map((player, i) => (
              <motion.div
                key={player.id}
                className="flex-[0_0_220px] md:flex-[0_0_260px] min-w-0"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
              >
                <Link to={`/squad/${player.id}`} className="block premium-card overflow-hidden group">
                  <div className="h-56 md:h-64 overflow-hidden relative">
                    <img
                      src={player.image!}
                      alt={player.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 bg-primary/90 text-primary-foreground px-2.5 py-1 rounded-lg font-display text-xs tracking-wider">
                      #{player.number}
                    </div>
                    {player.is_key_player && (
                      <div className="absolute top-3 right-3">
                        <Star className="w-5 h-5 text-accent fill-accent" />
                      </div>
                    )}
                    {player.badges?.[0] && (
                      <span className="absolute bottom-2 left-2 text-[8px] bg-accent/90 text-primary-foreground px-2 py-0.5 rounded-full font-display tracking-wider">{player.badges[0]}</span>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="font-display text-base text-card-foreground truncate">{player.name}</p>
                    <p className="text-[11px] text-primary/80 font-display tracking-wider">{player.nickname || player.position}</p>
                    <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground font-display">
                      <span>⚽ {player.goals}</span>
                      <span>🅰️ {player.assists}</span>
                      <span>📊 {player.appearances}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {allPlayers.slice(0, Math.min(8, allPlayers.length)).map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              className={`w-2 h-2 rounded-full transition-all ${selectedIndex === i ? "bg-primary w-6" : "bg-muted-foreground/30"}`}
              aria-label={`Go to player ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlayerCarousel;
