import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const FloatingSupportButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 10 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.8, x: 10 }}
          className="fixed bottom-20 right-6 z-50"
        >
          <Link
            to="/support"
            className="flex items-center gap-2 pl-3 pr-4 py-2.5 bg-card border border-primary/30 text-primary rounded-full shadow-elevated hover:bg-primary hover:text-primary-foreground transition-all group"
            aria-label="Support Dynamo"
          >
            <Heart className="w-4 h-4 group-hover:scale-110 transition-transform" fill="currentColor" />
            <span className="font-display text-[10px] tracking-wider">SUPPORT</span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingSupportButton;
