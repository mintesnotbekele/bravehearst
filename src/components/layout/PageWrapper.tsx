"use client";

import { motion, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
  /** Skip the fade-in animation (for speed-critical pages) */
  noAnimation?: boolean;
}

const pageVariants: Variants  = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.32,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function PageWrapper({
  children,
  className,
  noAnimation = false,
}: PageWrapperProps) {
  if (noAnimation) {
    return (
      <main
        id="main-content"
        className={cn("flex-1", className)}
        tabIndex={-1}
      >
        {children}
      </main>
    );
  }

  return (
    <motion.main
      id="main-content"
      className={cn("flex-1", className)}
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      tabIndex={-1}
    >
      {children}
    </motion.main>
  );
}