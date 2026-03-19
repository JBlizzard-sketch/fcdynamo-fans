import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Flame, Calendar, Tag } from "lucide-react";
import { useNews } from "@/hooks/use-supabase-data";
import { Skeleton } from "@/components/ui/skeleton";

const NewsArticle = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: articles, isLoading } = useNews();
  const article = articles?.find(a => a.id === id);

  if (isLoading) {
    return (
      <main>
        <section className="page-hero gradient-hero">
          <div className="container mx-auto px-4 relative">
            <Skeleton className="h-10 w-2/3 mb-4" />
            <Skeleton className="h-6 w-1/3" />
          </div>
        </section>
        <section className="section-padding bg-background">
          <div className="container mx-auto px-4 max-w-3xl">
            <Skeleton className="h-72 w-full rounded-xl mb-8" />
            <Skeleton className="h-4 w-full mb-3" />
            <Skeleton className="h-4 w-full mb-3" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </section>
      </main>
    );
  }

  if (!article) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="font-display text-4xl text-foreground mb-4">Article Not Found</h1>
          <Link to="/news" className="text-primary font-display tracking-wider hover:underline">← Back to News</Link>
        </div>
      </main>
    );
  }

  // Get related articles (same category, exclude current)
  const related = articles?.filter(a => a.category === article.category && a.id !== article.id).slice(0, 3) || [];

  return (
    <main>
      <section className="page-hero relative">
        <div className="absolute inset-0">
          {article.image ? (
            <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
          ) : (
            <div className="gradient-hero w-full h-full" />
          )}
          <div className="page-hero-overlay" />
        </div>
        <div className="container mx-auto px-4 relative">
          <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-primary-foreground/60 hover:text-primary-foreground font-display text-sm tracking-wider mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-display tracking-wider bg-primary/80 text-primary-foreground px-3 py-1 rounded-full">{article.category}</span>
            {article.is_hot && (
              <span className="inline-flex items-center gap-1 text-xs font-display tracking-wider bg-primary text-primary-foreground px-3 py-1 rounded-full shadow-glow">
                <Flame className="w-3 h-3" /> HOT
              </span>
            )}
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary-foreground text-shadow-hero leading-tight max-w-4xl">
            {article.title}
          </h1>
          <div className="flex items-center gap-4 mt-4 text-primary-foreground/50 text-sm">
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {article.date}</span>
            <span className="flex items-center gap-1"><Tag className="w-4 h-4" /> {article.category}</span>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {article.image && (
              <div className="rounded-2xl overflow-hidden mb-10 shadow-elevated">
                <img src={article.image} alt={article.title} className="w-full h-64 md:h-96 object-cover" />
              </div>
            )}

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-foreground font-semibold leading-relaxed mb-6">{article.excerpt}</p>
              {article.content ? (
                <div className="text-muted-foreground leading-relaxed space-y-4">
                  {article.content.split("\n").map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground leading-relaxed italic">Full article content coming soon. Check back later for the complete story!</p>
              )}
            </div>

            {/* Share */}
            <div className="mt-12 pt-8 border-t border-border">
              <p className="font-display text-sm text-muted-foreground tracking-wider mb-4">SHARE THIS ARTICLE</p>
              <div className="flex gap-3">
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-muted text-muted-foreground rounded-lg text-sm font-display tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  𝕏 Twitter
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-muted text-muted-foreground rounded-lg text-sm font-display tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  📘 Facebook
                </a>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(article.title + " " + window.location.href)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-muted text-muted-foreground rounded-lg text-sm font-display tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  💬 WhatsApp
                </a>
              </div>
            </div>
          </motion.div>

          {/* Related articles */}
          {related.length > 0 && (
            <div className="mt-16">
              <div className="red-line mb-4" />
              <h2 className="font-display text-2xl text-foreground mb-8">Related Stories</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((r, i) => (
                  <motion.div key={r.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} viewport={{ once: true }}>
                    <Link to={`/news/${r.id}`} className="block premium-card overflow-hidden group">
                      <div className="h-36 overflow-hidden">
                        {r.image ? (
                          <img src={r.image} alt={r.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                        ) : (
                          <div className="gradient-dark w-full h-full flex items-center justify-center">
                            <span className="font-display text-3xl text-primary/10">FC D</span>
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <span className="text-[10px] font-display tracking-wider text-primary">{r.date}</span>
                        <h3 className="font-display text-sm text-card-foreground mt-1 group-hover:text-primary transition-colors leading-snug">{r.title}</h3>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default NewsArticle;
