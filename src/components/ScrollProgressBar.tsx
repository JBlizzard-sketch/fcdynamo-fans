import { useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";

const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left"
      style={{
        scaleX: scrollYProgress,
        background: "linear-gradient(90deg, hsl(0 100% 50%), hsl(15 100% 55%), hsl(45 100% 51%))",
      }}
    />
  );
};

export default ScrollProgressBar;
