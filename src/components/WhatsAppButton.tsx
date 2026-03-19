import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/254700000000?text=Hi%20FC%20Dynamo!%20🔴⚫";

const WhatsAppButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ scale: 1.1 }}
          className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-elevated transition-shadow hover:shadow-glow-lg"
          style={{ background: "hsl(142 70% 45%)" }}
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 text-primary-foreground" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-primary rounded-full animate-ping" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-primary rounded-full" />
        </motion.a>
      )}
    </AnimatePresence>
  );
};

export default WhatsAppButton;
