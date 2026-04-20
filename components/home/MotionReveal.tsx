"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type MotionRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "left" | "right";
};

export default function MotionReveal({
  children,
  className,
  delay = 0,
  direction = "right",
}: MotionRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const offset = direction === "right" ? 28 : -28;

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, x: offset, y: 12, scale: 0.985 }
      }
      whileInView={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 1, x: 0, y: 0, scale: 1 }
      }
      viewport={{ once: true, amount: 0.24, margin: "0px 0px -72px 0px" }}
      transition={{
        delay,
        duration: prefersReducedMotion ? 0.28 : 0.72,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
