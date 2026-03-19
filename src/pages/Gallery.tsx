import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, Camera } from "lucide-react";
import { useGallery } from "@/hooks/use-supabase-data";
import { CardSkeleton, ErrorState } from "@/components/LoadingStates";

const Gallery = () => {
  const { data: images, isLoading, error } = useGallery();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(images?.map(i => i.category).filter(Boolean) || [])];
  const filtered = filter === "All" ? images : images?.filter(i => i.category === filter);

  const openLightbox = (idx: number) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(null);

  const goNext = useCallback(() => {
    if (lightboxIdx === null || !filtered) return;
    setLightboxIdx((lightboxIdx + 1) % filtered.length);
  }, [lightboxIdx, filtered]);

  const goPrev = useCallback(() => {
    if (lightboxIdx === null || !filtered) return;
    setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length);
  }, [lightboxIdx, filtered]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightboxIdx, goNext, goPrev]);

  useEffect(() => {
    if (lightboxIdx !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [lightboxIdx]);

  return (
    <main>
      {/* Cinematic Hero */}
      <section className="page-hero">
        <div className="absolute inset-0">
          <img src="https://res.cloudinary.com/dbwfwuctp/image/upload/mkapafans2_zhaked.jpg" alt="Mkapa fans" className="w-full h-full object-cover" />
          <div className="page-hero-overlay" />
          <div className="absolute inset-0 noise-overlay opacity-40" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="red-line-wide" />
              <span className="font-accent text-primary text-sm tracking-[0.3em]">PICHA ZA DYNAMO</span>
            </div>
            <h1 className="font-display text-6xl md:text-8xl text-primary-foreground text-shadow-hero leading-[0.9]">
              <span className="text-gradient-ember">Gallery</span>
            </h1>
            <p className="text-primary-foreground/50 mt-4 text-lg">
              Moments that define FC Dynamo · {images?.length || "..."} photos
            </p>
          </motion.div>

          {/* Category pills in hero */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex gap-3 mt-8 flex-wrap">
            <Camera className="w-4 h-4 text-primary-foreground/40 mt-1.5" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat!)}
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
          {isLoading && <CardSkeleton count={8} />}
          {error && <ErrorState message="Failed to load gallery" />}

          {!isLoading && !error && filtered && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[220px]">
              {filtered.map((img, i) => (
                <motion.div
                  key={img.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.03 }}
                  viewport={{ once: true }}
                  className={`rounded-xl overflow-hidden group cursor-pointer relative ${img.span || ""}`}
                  onClick={() => openLightbox(i)}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div className="flex items-center justify-between w-full">
                      <p className="text-primary-foreground text-xs font-display tracking-wider truncate">{img.alt}</p>
                      <ZoomIn className="w-5 h-5 text-primary shrink-0 ml-2" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <p className="text-center text-xs text-muted-foreground/40 mt-12 italic">
            More photos coming · Submit yours via the contact page! · Tuma picha zako!
          </p>
        </div>
      </section>

      {/* Premium Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && filtered && filtered[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-secondary/95 backdrop-blur-xl flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 p-3 glass-dark rounded-full text-secondary-foreground hover:text-primary transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 glass-dark rounded-full text-secondary-foreground hover:text-primary transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 glass-dark rounded-full text-secondary-foreground hover:text-primary transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <motion.div
              key={lightboxIdx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="max-w-[90vw] max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filtered[lightboxIdx].src}
                alt={filtered[lightboxIdx].alt}
                className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-dramatic"
              />
              <div className="text-center mt-4">
                <p className="text-secondary-foreground/80 font-display text-sm tracking-wider">
                  {filtered[lightboxIdx].alt}
                </p>
                <p className="text-secondary-foreground/30 text-xs mt-1 font-display tracking-widest">
                  {lightboxIdx + 1} / {filtered.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Gallery;
