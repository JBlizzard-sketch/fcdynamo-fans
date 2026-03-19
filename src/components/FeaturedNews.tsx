import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Clock } from "lucide-react";
import { useNews } from "@/hooks/use-supabase-data";
import { Skeleton } from "@/components/ui/skeleton";

const FeaturedNews = () => {
  const { data: articles, isLoading } = useNews();
  const featured = articles?.slice(0, 4) || [];

  return (
    <section className="section-padding bg-background section-divider" aria-label="Latest news">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-14">
          <div>
            <div className="red-line-wide mb-4" />
            <p className="text-primary font-display text-sm tracking-[0.25em] mb-1">Latest</p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground">
              Club <span className="text-gradient-ember">News</span>
            </h2>
          </div>
          <Link to="/news" className="hidden md:flex items-center gap-2 text-primary font-display text-sm tracking-wide hover:gap-3 transition-all group">
            All News <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1,2,3,4].map(i => (
              <div key={i} className="premium-card-static overflow-hidden">
                <Skeleton className="h-48 w-full" />
                <div className="p-5 space-y-3"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-3 w-full" /></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((article, i) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                viewport={{ once: true }}
              >
                <Link to={`/news/${article.id}`} className="block group premium-card-glow overflow-hidden h-full">
                  <div className="h-48 overflow-hidden relative">
                    {article.image ? (
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        loading="lazy"
                      />
                    ) : (
                      <div className="gradient-dark w-full h-full flex items-center justify-center noise-overlay">
                        <span className="font-accent text-5xl text-primary/10 tracking-widest">FCD</span>
                      </div>
                    )}
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {article.is_hot && (
                      <div className="absolute top-3 right-3 bg-primary rounded-full p-2 shadow-glow animate-glow-pulse">
                        <Flame className="w-4 h-4 text-primary-foreground" />
                      </div>
                    )}
                    
                    {/* Category floating tag */}
                    <div className="absolute bottom-3 left-3">
                      <span className="text-[10px] font-display tracking-wider bg-secondary/80 backdrop-blur-md text-secondary-foreground px-3 py-1.5 rounded-full border border-border/20">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  
                  {/* Accent line */}
                  <div className={`h-0.5 ${article.is_hot ? "gradient-ember" : "bg-primary/40"}`} />
                  
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3 text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span className="text-[10px]">{article.date}</span>
                    </div>
                    <h3 className="font-display text-lg text-card-foreground mb-2 group-hover:text-primary transition-colors duration-300 leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{article.excerpt}</p>
                    <span className="inline-flex items-center gap-1 mt-4 text-xs font-display tracking-wider text-primary group-hover:gap-2 transition-all">
                      Read More <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        )}

        <Link to="/news" className="md:hidden flex items-center justify-center gap-2 text-primary font-display text-sm tracking-wide mt-10 hover:gap-3 transition-all">
          All News <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
};

export default FeaturedNews;
