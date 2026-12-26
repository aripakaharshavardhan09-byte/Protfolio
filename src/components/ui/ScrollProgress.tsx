"use client";

import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="no-print fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#8b5cf6] via-[#3b82f6] to-[#22d3ee]"
    />
  );
}
