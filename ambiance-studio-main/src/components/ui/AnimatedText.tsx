import { motion, useReducedMotion } from 'framer-motion';
import { ReactNode, useMemo } from 'react';

interface AnimatedTextProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  splitWords?: boolean;
}

export default function AnimatedText({ 
  children, 
  className = '', 
  delay = 0,
  splitWords = false 
}: AnimatedTextProps) {
  const prefersReducedMotion = useReducedMotion();

  const canUseWhileInView = useMemo(() => {
    if (prefersReducedMotion) return false;
    if (typeof window === 'undefined') return false;
    return 'IntersectionObserver' in window;
  }, [prefersReducedMotion]);

  if (splitWords && typeof children === 'string') {
    const words = children.split(' ');
    
    return (
      <span className={className}>
        {words.map((word, index) => (
          <span key={index} className="inline-block overflow-hidden">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              {...(canUseWhileInView
                ? {
                    whileInView: { y: 0, opacity: 1 },
                    viewport: { once: true, amount: 0.2, margin: '-10% 0px -10% 0px' },
                  }
                : { animate: { y: 0, opacity: 1 } })}
              transition={{
                duration: 0.6,
                delay: delay + index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-block"
            >
              {word}
            </motion.span>
            {index < words.length - 1 && '\u00A0'}
          </span>
        ))}
      </span>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      {...(canUseWhileInView
        ? {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.2, margin: '-10% 0px -10% 0px' },
          }
        : { animate: { opacity: 1, y: 0 } })}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
