import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Flame, Newspaper } from "lucide-react";
import { useNews } from "@/hooks/use-supabase-data";
import { CardSkeleton, ErrorState } from "@/components/LoadingStates";

const categories = ["All", "Matches", "Cup", "Transfers", "Community"];

const News = () => {
  const [filter, setFilter] = useState("All");
  const { data: articles, isLoading, error } = useNews();
  const filtered = filter === "All" ? articles : articles?.filter((a) => a.category === filter);

  return (
    <main>
      {/* Cinematic Hero */}
      <section className="page-hero gradient-hero relative">
        <div className="absolute inset-0 noise-overlay opacity-40" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="red-line-wide" />
              <span className="font-accent text-primary-foreground/60 text-sm tracking-[0.3em]">LATEST UPDATES</span>
            </div>
            <h1 className="font-display text-6xl md:text-8xl text-primary-foreground text-shadow-hero leading-[0.9]">
              <span className="text-gradient-ember">News</span>
            </h1>
            <p className="text-primary-foreground/50 mt-4 text-lg">
              Habari za hivi karibuni · {articles?.length || "..."} stories
            </p>
          </motion.div>

          {/* Category pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex gap-3 mt-8 flex-wrap"
          >
            <Newspaper className="w-4 h-4 text-primary-foreground/40 mt-1.5" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 text-xs font-display tracking-wider rounded-full transition-all duration-300 ${
                  filter === cat
                    ? "bg-primary-foreground text-secondary shadow-elevated"
                    : "glass-dark text-primary-foreground/60 hover:text-primary-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 relative">
          {isLoading && <CardSkeleton count={6} />}
          {error && <ErrorState message="Failed to load news" />}

          {!isLoading && !error && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered?.map((a, i) => (
                <motion.article
                  key={a.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  viewport={{ once: true }}
                >
                  <Link to={`/news/${a.id}`} className="block premium-card-glow overflow-hidden group">
                    <div className={`h-52 relative overflow-hidden ${a.is_hot ? "border-b-2 border-primary" : ""}`}>
                      {a.image ? (
                        <img src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                      ) : (
                        <div className="gradient-dark w-full h-full flex items-center justify-center">
                          <span className="font-accent text-6xl text-primary/10">FC D</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-card/60 via-transparent to-transparent" />
                      {a.is_hot && (
                        <div className="absolute top-3 right-3 bg-primary rounded-full p-1.5 shadow-glow animate-pulse">
                          <Flame className="w-4 h-4 text-primary-foreground" />
                        </div>
                      )}
                      {/* Category floating tag */}
                      <span className="absolute bottom-3 left-3 text-[9px] font-display tracking-wider bg-secondary/80 backdrop-blur-sm text-primary px-2.5 py-1 rounded-full border border-primary/20">
                        {a.category}
                      </span>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-[10px] text-muted-foreground">{a.date}</span>
                        {a.is_hot && <span className="text-[9px] font-display tracking-wider text-primary">🔥 HOT</span>}
                      </div>
                      <h3 className="font-display text-lg text-card-foreground mb-2 group-hover:text-primary transition-colors duration-300 leading-snug">{a.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{a.excerpt}</p>
                      <span className="inline-flex items-center gap-1 mt-4 text-xs font-display tracking-wider text-primary group-hover:gap-2 transition-all">
                        Read More <span className="group-hover:translate-x-1 transition-transform">→</span>
                      </span>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default News;
