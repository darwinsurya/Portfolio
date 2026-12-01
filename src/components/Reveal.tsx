import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  amount?: number;
}

export function Reveal({ children, className, delay = 0, y = 26, amount = 0.2 }: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface MaskedLineProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  animateOnLoad?: boolean;
}

export function MaskedLine({
  children,
  delay = 0,
  className,
  animateOnLoad = false,
}: MaskedLineProps) {
  const reduce = useReducedMotion();
  const motionProps = animateOnLoad
    ? { initial: reduce ? false : { y: '112%' }, animate: { y: '0%' } }
    : {
        initial: reduce ? false : { y: '112%' },
        whileInView: { y: '0%' },
        viewport: { once: true, amount: 0.5 },
      };

  return (
    <span className={`mask-line ${className ?? ''}`}>
      <motion.span
        className="mask-line__inner"
        {...motionProps}
        transition={{ duration: 1.05, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}
