import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface PageTransitionProps {
  title: string;
  children: React.ReactNode;
}

export function PageTransition({ title, children }: PageTransitionProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

