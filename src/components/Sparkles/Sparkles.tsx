import { type ReactNode, useMemo, useRef, memo } from "react";
import { motion, useReducedMotion, useInView } from "motion/react";
import "./Sparkles.scss";

// Types & Constants
const COLORS = ["first", "second", "third", "fourth"] as const;
type SparkleColor = (typeof COLORS)[number];

// Âncoras fixas em %
const SPARKLE_ANCHORS = [
  { x: 10, y: -15 },
  { x: 85, y: -10 },
  { x: 45, y: -20 }, // Topo
  { x: 5, y: 45 },
  { x: 92, y: 50 },
  { x: 50, y: 55 }, // Meio
  { x: 15, y: 85 },
  { x: 80, y: 90 },
  { x: 40, y: 80 }, // Base
  { x: 25, y: 35 },
  { x: 70, y: 65 },
  { x: 10, y: 10 }, // Espalhados
];

type Sparkle = {
  id: string;
  x: number;
  y: number;
  maxScale: number;
  duration: number;
  delay: number;
  repeatDelay: number;
  color: SparkleColor;
};

interface SparklesProps {
  children: ReactNode;
  count?: number;
  className?: string;
}

// Utils
function pseudoRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

/**
 * Gera os dados baseados nas âncoras
 * Cada âncora tem um leve "jitter" para não parecer uma grade perfeita.
 */
const generateSparklesFromAnchors = (count: number): Sparkle[] => {
  // limite do número de âncoras disponíveis ou count
  const anchorsToUse = SPARKLE_ANCHORS.slice(0, count);

  return anchorsToUse.map((anchor, i) => {
    const r = (seed: number) => pseudoRandom(i + seed);

    return {
      id: `sparkle-fixed-${i}`,
      // Âncora fixa + jitter de até 8% para variação
      x: anchor.x + (r(0.1) * 8 - 4),
      y: anchor.y + (r(0.2) * 8 - 4),
      maxScale: 0.7 + r(0.3) * 0.8,
      duration: 1.5 + r(0.4) * 1.2,
      delay: r(0.5) * 2,
      repeatDelay: 0.2 + r(0.6) * 1,
      color: COLORS[Math.floor(r(0.7) * COLORS.length)],
    };
  });
};

// Component
export const Sparkles = memo(
  ({ children, count = 12, className = "" }: SparklesProps) => {
    const containerRef = useRef<HTMLSpanElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-50px" });
    const shouldReduceMotion = useReducedMotion();

    // Gera a lista estável baseada nas âncoras
    const sparkles = useMemo(() => generateSparklesFromAnchors(count), [count]);

    return (
      <span ref={containerRef} className={`sparkles ${className}`}>
        {isInView &&
          !shouldReduceMotion &&
          sparkles.map((s) => (
            <motion.svg
              key={s.id}
              aria-hidden="true"
              className={`sparkle sparkle--${s.color}`}
              viewBox="0 0 21 21"
              width={16}
              height={16}
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
              }}
              initial={{ opacity: 0, scale: 0, rotate: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, s.maxScale, 0],
                rotate: [0, 90, 180],
              }}
              transition={{
                duration: s.duration,
                delay: s.delay,
                ease: "easeInOut",
                repeat: Infinity,
                repeatDelay: s.repeatDelay,
              }}
            >
              <path d="M9.82531 0.843845C10.0553 0.215178 10.9446 0.215178 11.1746 0.843845L11.8618 2.72026C12.4006 4.19229 12.3916 6.39157 13.5 7.5C14.6084 8.60843 16.8077 8.59935 18.2797 9.13822L20.1561 9.82534C20.7858 10.0553 20.7858 10.9447 20.1561 11.1747L18.2797 11.8618C16.8077 12.4007 14.6084 12.3916 13.5 13.5C12.3916 14.6084 12.4006 16.8077 11.8618 18.2798L11.1746 20.1562C10.9446 20.7858 10.0553 20.7858 9.82531 20.1562L9.82531 20.1562L9.13819 18.2798C8.59932 16.8077 8.60843 14.6084 7.5 13.5C6.39157 12.3916 4.19225 12.4007 2.72023 11.8618L0.843814 11.1747C0.215148 10.9447 0.215148 10.0553 0.843814 9.82534L2.72023 9.13822C4.19225 8.59935 6.39157 8.60843 7.5 7.5C8.60843 6.39157 8.59932 4.19229 9.13819 2.72026L9.82531 0.843845Z" />
            </motion.svg>
          ))}

        <span className="sparkles__content">{children}</span>
      </span>
    );
  },
);

Sparkles.displayName = "Sparkles";
