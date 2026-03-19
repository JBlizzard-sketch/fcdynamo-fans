import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

const slides = [
  {
    image: hero1,
    title: "Dynamo",
    titleAccent: "Faithful!",
    subtitle: "The fan-powered hub for FC Dynamo Kitui. 3rd in Zone B · 23 PTS · Together we rise!",
    cta: { label: "View Fixtures", to: "/fixtures" },
    badge: "🔴 By Fans, For Fans",
  },
  {
    image: "https://res.cloudinary.com/dbwfwuctp/image/upload/machisu2_icqeqq.jpg",
    title: "Machisu",
    titleAccent: "Our Hero!",
    subtitle: "Saved 2 pens incl. Panenka! 4-3 shootout win vs Kibera Black Stars. The fans went wild!",
    cta: { label: "Full Story", to: "/fixtures" },
    badge: "🧤 Fan Favourite",
  },
  {
    image: hero2,
    title: "Our",
    titleAccent: "Pride",
    subtitle: "2024 Division Two Champions · 2025 Mashujaa Cup Winners · We celebrated together!",
    cta: { label: "Our Story", to: "/about" },
    badge: "🏆 Fan Memories",
  },
  {
    image: "https://res.cloudinary.com/dbwfwuctp/image/upload/teaminhomekits_aa5dkm.jpg",
    title: "Know",
    titleAccent: "Your Squad",
    subtitle: "29 players we love. Enoch Ouma · Agogo · Machisu · Nzamalu Jr · Mr Sisuu — our heroes!",
    cta: { label: "Meet the Squad", to: "/squad" },
    badge: "29 Players · Our Boys",
  },
  {
    image: "https://res.cloudinary.com/dbwfwuctp/image/upload/mkapafans_rdh4pf.jpg",
    title: "Mkapa Stadium",
    titleAccent: "We Were There!",
    subtitle: "Packed stands, electric atmosphere. The 12th man making our presence felt every matchday.",
    cta: { label: "About Us", to: "/about" },
    badge: "📍 Our Fortress",
  },
  {
    image: hero3,
    title: "Heart of",
    titleAccent: "The Fans",
    subtitle: "Fan meetups · Watch parties · Community events · We are more than supporters — we are family!",
    cta: { label: "Latest News", to: "/news" },
    badge: "🤝 Fan Community",
  },
  {
    image: "https://res.cloudinary.com/dbwfwuctp/image/upload/topfans_h25x81.jpg",
    title: "Predict",
    titleAccent: "& Win! 🎯",
    subtitle: "Predict match scores as a fan — no signup needed! Exact score = 3pts, correct result = 1pt. Climb the fan leaderboard!",
    cta: { label: "Predict Now", to: "/fixtures" },
    badge: "🆕 Fan Game — Jump In!",
  },
  {
    image: "https://res.cloudinary.com/dbwfwuctp/image/upload/topfans_h25x81.jpg",
    title: "The 12th",
    titleAccent: "Man!",
    subtitle: "23K+ Facebook fans · Viral reels · Sheng vibes · Dynamo ni yetu! Join the faithful!",
    cta: { label: "Join the Faithful", to: "/join" },
    badge: "🔴⚫ Fan Power",
  },
];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % slides.length);
  }, []);
  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-[85vh] md:h-[95vh] overflow-hidden bg-secondary" aria-label="Hero carousel">
      {/* Background image with Ken Burns effect */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="w-full h-full object-cover"
            loading={current === 0 ? "eager" : "lazy"}
          />
          {/* Multi-layer cinematic overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 via-secondary/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/40 via-transparent to-transparent" />
          {/* Noise texture for film grain */}
          <div className="absolute inset-0 noise-overlay" />
        </motion.div>
      </AnimatePresence>

      {/* Decorative elements */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-primary/3 rounded-full blur-2xl" />

      {/* Content */}
      <div className="absolute inset-0 flex items-end">
        <div className="container mx-auto px-4 pb-24 md:pb-36">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -40, filter: "blur(6px)" }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
              className="max-w-4xl"
            >
              {/* Badge */}
              {slides[current].badge && (
                <motion.div
                  initial={{ opacity: 0, x: -30, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ delay: 0.35, type: "spring", stiffness: 200 }}
                  className="inline-flex items-center mb-6 px-5 py-2 bg-primary/90 backdrop-blur-md rounded-full text-primary-foreground text-xs font-display tracking-wider shadow-glow"
                >
                  {slides[current].badge}
                </motion.div>
              )}

              {/* Split title for accent effect */}
              <h1 className="font-display text-shadow-hero leading-[0.9] mb-6">
                <span className="block text-5xl md:text-7xl lg:text-[6rem] text-secondary-foreground">
                  {slides[current].title}
                </span>
                <span className="block text-5xl md:text-7xl lg:text-[6rem] text-gradient-ember">
                  {slides[current].titleAccent}
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-lg md:text-xl text-secondary-foreground/75 mb-10 font-body max-w-2xl text-shadow-sm leading-relaxed"
              >
                {slides[current].subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Link
                  to={slides[current].cta.to}
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-display tracking-wider text-sm rounded-xl shadow-glow-lg hover:shadow-elevated transition-all duration-500 hover:scale-105 relative overflow-hidden"
                >
                  <span className="relative z-10">{slides[current].cta.label}</span>
                  <ChevronRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Controls — refined */}
      <div className="absolute bottom-8 right-4 md:right-8 flex items-center gap-5">
        <button onClick={prev} className="p-3.5 glass-premium rounded-full hover:bg-primary/80 text-secondary-foreground transition-all duration-300 hover:scale-110" aria-label="Previous slide">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="relative group"
              aria-label={`Go to slide ${i + 1}`}
            >
              <div className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${i === current ? "bg-primary scale-150 shadow-glow" : "bg-secondary-foreground/25 hover:bg-secondary-foreground/50 group-hover:scale-125"}`} />
              {i === current && (
                <motion.div
                  layoutId="dot-ring"
                  className="absolute -inset-1.5 rounded-full border-2 border-primary/40"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
            </button>
          ))}
        </div>
        <button onClick={next} className="p-3.5 glass-premium rounded-full hover:bg-primary/80 text-secondary-foreground transition-all duration-300 hover:scale-110" aria-label="Next slide">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-8 left-4 md:left-8 flex items-center gap-3">
        <span className="font-accent text-4xl text-primary">{String(current + 1).padStart(2, "0")}</span>
        <div className="w-12 h-px bg-secondary-foreground/30" />
        <span className="font-accent text-lg text-secondary-foreground/40">{String(slides.length).padStart(2, "0")}</span>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-secondary-foreground/5">
        <motion.div
          key={current}
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 5.5, ease: "linear" }}
          className="h-full gradient-ember"
        />
      </div>
    </section>
  );
};

export default HeroCarousel;