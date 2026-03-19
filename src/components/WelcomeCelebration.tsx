import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Star, Trophy, Heart, Flame, X } from "lucide-react";

type Props = {
  displayName: string;
  onClose: () => void;
};

const confettiColors = ["#FF0000", "#FFD700", "#FF4500", "#FFA500", "#FFFFFF"];

function Confetti() {
  const pieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.8,
    duration: 1.5 + Math.random() * 2,
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
    size: 4 + Math.random() * 8,
    rotation: Math.random() * 360,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {pieces.map(p => (
        <motion.div
          key={p.id}
          initial={{ y: -20, x: `${p.x}vw`, opacity: 1, rotate: 0 }}
          animate={{ y: "100vh", opacity: 0, rotate: p.rotation + 720 }}
          transition={{ duration: p.duration, delay: p.delay, ease: "easeIn" }}
          style={{ position: "absolute", width: p.size, height: p.size, backgroundColor: p.color, borderRadius: p.size > 8 ? "50%" : "2px" }}
        />
      ))}
    </div>
  );
}

const WelcomeCelebration = ({ displayName, onClose }: Props) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onClose, 500);
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md"
          onClick={() => { setShow(false); setTimeout(onClose, 300); }}
        >
          <Confetti />

          <motion.div
            initial={{ scale: 0.3, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.2 }}
            className="relative text-center max-w-md mx-4 p-10 rounded-3xl bg-gradient-to-b from-secondary via-secondary to-background border border-border/50 shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <button onClick={() => { setShow(false); setTimeout(onClose, 300); }} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
              <X className="w-5 h-5" />
            </button>

            {/* Animated icons orbit */}
            <div className="relative w-24 h-24 mx-auto mb-6">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0"
              >
                <Star className="absolute -top-2 left-1/2 -translate-x-1/2 w-5 h-5 text-accent" />
                <Trophy className="absolute top-1/2 -right-2 -translate-y-1/2 w-5 h-5 text-primary" />
                <Flame className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-5 text-accent" />
                <Heart className="absolute top-1/2 -left-2 -translate-y-1/2 w-5 h-5 text-primary" />
              </motion.div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.4 }}
                className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto shadow-glow"
              >
                <Sparkles className="w-10 h-10 text-primary-foreground" />
              </motion.div>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="font-display text-3xl md:text-4xl text-foreground mb-2"
            >
              Karibu, <span className="text-gradient-ember">{displayName}!</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-muted-foreground text-sm mb-6"
            >
              Welcome to the FC Dynamo family! 🔴⚫<br />
              You're now part of something legendary.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap gap-2 justify-center"
            >
              {["🏟️ Match Updates", "💬 Fan Forum", "🎫 Early Tickets", "🏆 MOTM Voting"].map(perk => (
                <span key={perk} className="text-xs bg-muted/50 px-3 py-1.5 rounded-full text-foreground">
                  {perk}
                </span>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="text-xs text-muted-foreground mt-6"
            >
              Tap anywhere to continue
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeCelebration;
