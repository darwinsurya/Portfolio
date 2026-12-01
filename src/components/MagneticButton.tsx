import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import type { ReactNode } from 'react';

interface MagneticProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  href,
  onClick,
  className,
  ariaLabel,
  download,
  target,
  rel,
  strength = 0.16,
}: MagneticProps) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 240, damping: 22, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 240, damping: 22, mass: 0.5 });

  const move = (event: { currentTarget: HTMLElement; clientX: number; clientY: number }) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const shared = {
    className,
    style: { x: springX, y: springY },
    whileTap: reduce ? undefined : { scale: 0.96 },
    transition: { type: 'spring' as const, duration: 0.3, bounce: 0 },
    onPointerMove: move,
    onPointerLeave: reset,
    onBlur: reset,
    'aria-label': ariaLabel,
  };

  if (href) {
    return (
      <motion.a
        {...shared}
        href={href}
        download={download}
        target={target}
        rel={rel}
        onClick={onClick}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button {...shared} type="button" onClick={onClick}>
      {children}
    </motion.button>
  );
}
