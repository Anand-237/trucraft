import { motion, useReducedMotion } from 'framer-motion';

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  badge?: string;
}

export function ImageReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  badge,
}: ImageRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden bg-[#EFF8FD] ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        fetchPriority={priority ? 'high' : undefined}
        loading={priority ? undefined : 'lazy'}
        initial={prefersReduced ? { scale: 1 } : { scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${imgClassName}`}
      />
      {badge && (
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-[#171717] shadow-xs backdrop-blur-md border border-[#8CCCEB]/60">
          {badge}
        </span>
      )}
    </motion.div>
  );
}

