import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Ticket, X } from "lucide-react";

const TicketTeaser = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("ticket-teaser-dismissed");
    if (dismissed) return;
    const timer = setTimeout(() => setVisible(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem("ticket-teaser-dismissed", "1");
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 80 }}
          className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-6 sm:w-80 z-40"
        >
          <div className="relative bg-secondary border border-primary/30 rounded-2xl p-5 shadow-elevated">
            <button onClick={dismiss} className="absolute top-3 right-3 text-secondary-foreground/40 hover:text-secondary-foreground transition-colors" aria-label="Dismiss">
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Ticket className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-display text-sm text-secondary-foreground tracking-wider">TICKETS AVAILABLE!</p>
                <p className="text-[10px] text-secondary-foreground/50">KSh 50 per ticket</p>
              </div>
            </div>
            <p className="text-xs text-secondary-foreground/60 mb-4">
              Don't miss out — secure your seat at Mkapa Stadium! 🔴⚫
            </p>
            <Link
              to="/tickets"
              onClick={dismiss}
              className="block w-full text-center py-2.5 bg-primary text-primary-foreground font-display text-sm tracking-wider rounded-xl hover:bg-accent transition-colors shadow-glow"
            >
              Buy Tickets Now →
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TicketTeaser;
