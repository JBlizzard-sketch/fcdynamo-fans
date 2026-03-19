import { motion } from "framer-motion";
import { ShoppingBag, ChevronRight, Tag } from "lucide-react";
import { useProducts } from "@/hooks/use-supabase-data";
import { CardSkeleton, ErrorState } from "@/components/LoadingStates";

const Shop = () => {
  const { data: products, isLoading, error } = useProducts();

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
              <span className="font-accent text-primary-foreground/60 text-sm tracking-[0.3em]">OFFICIAL MERCH</span>
            </div>
            <h1 className="font-display text-6xl md:text-8xl text-primary-foreground text-shadow-hero leading-[0.9]">
              <span className="text-gradient-ember">Shop</span>
            </h1>
            <p className="text-primary-foreground/50 mt-4 text-lg">Duka la Dynamo · Official FC Dynamo Merchandise</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex gap-3 mt-8">
            <div className="glass-dark px-4 py-2 rounded-full flex items-center gap-2">
              <Tag className="w-3.5 h-3.5 text-primary" />
              <span className="font-display text-xs text-primary-foreground/70 tracking-wider">{products?.length || "..."} Items</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 relative">
          {isLoading && <CardSkeleton count={6} />}
          {error && <ErrorState message="Failed to load products" />}

          {!isLoading && !error && products && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="premium-card-glow overflow-hidden group"
                >
                  <div className="h-56 bg-gradient-to-br from-secondary via-secondary/80 to-primary/10 flex items-center justify-center relative overflow-hidden">
                    {p.image ? (
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                    ) : (
                      <ShoppingBag className="w-20 h-20 text-primary/15 group-hover:text-primary/25 transition-colors duration-500" />
                    )}
                    {p.badge && (
                      <span className="absolute top-3 right-3 text-[9px] font-display tracking-wider bg-primary/90 text-primary-foreground px-3 py-1.5 rounded-full shadow-glow">{p.badge}</span>
                    )}
                    {/* Bottom gradient overlay */}
                    <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-card to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl text-card-foreground mb-1 group-hover:text-primary transition-colors">{p.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{p.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-accent text-3xl text-primary">KSh {p.price.toLocaleString()}</span>
                      <button className="group/btn inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-display text-xs tracking-wider rounded-lg hover:bg-accent transition-all shadow-card hover:shadow-glow">
                        Add to Cart
                        <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
          <p className="text-center text-sm text-muted-foreground/40 mt-12 italic">Shop integration coming soon with Stripe payments.</p>
        </div>
      </section>
    </main>
  );
};

export default Shop;
