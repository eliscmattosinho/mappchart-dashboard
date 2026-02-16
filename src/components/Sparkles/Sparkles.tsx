import React, {
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { motion, useReducedMotion, useInView } from "motion/react";
import "./Sparkles.scss";

// Types
const COLORS = ["first", "second", "third", "fourth"] as const;
type SparkleColor = (typeof COLORS)[number];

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
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function random(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function generateSparkle(width: number, height: number): Sparkle {
  const zone = Math.random();

  let x: number;
  let y: number;

  if (zone < 0.35) {
    // borda
    const axis = Math.random() < 0.5 ? "vertical" : "horizontal";

    if (axis === "vertical") {
      x = random(-6, width + 6);
      y =
        Math.random() < 0.5
          ? random(-6, -2) // top
          : random(height + 2, height + 6); // bottom
    } else {
      y = random(-6, height + 6);
      x =
        Math.random() < 0.5
          ? random(-6, -2) // left
          : random(width + 2, width + 6); // right
    }
  } else if (zone < 0.9) {
    // inside (prioridade maior)
    x = random(2, width - 2);
    y = random(2, height - 2);
  } else {
    // outside (quase colado)
    x = random(-3, width + 3);
    y = random(-3, height + 3);
  }

  const r = Math.random();
  const maxScale =
    r < 0.07
      ? random(1.45, 1.7)
      : r < 0.25
        ? random(1.1, 1.25)
        : random(0.85, 1.0);

  return {
    id: crypto.randomUUID(),
    x,
    y,
    maxScale,
    duration: random(1.6, 2.4),
    delay: random(0, 0.5),
    repeatDelay: random(0.4, 1.2),
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  };
}

// Component
export const Sparkles: React.FC<SparklesProps> = ({
  children,
  count = 12,
  className = "",
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, {
    once: true,
    margin: "-80px",
  });

  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const shouldReduceMotion = useReducedMotion();

  // gera SOMENTE quando visível
  useIsomorphicLayoutEffect(() => {
    if (!isInView || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();

    setSparkles(
      Array.from({ length: count }, () =>
        generateSparkle(rect.width, rect.height),
      ),
    );
  }, [isInView, count]);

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
            initial={{
              opacity: 0,
              scale: 0,
              rotate: 0,
              x: s.x,
              y: s.y,
            }}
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
            <path d="M9.82531 0.843845C10.0553 0.215178 10.9446 0.215178 11.1746 0.843845L11.8618 2.72026C12.4006 4.19229 12.3916 6.39157 13.5 7.5C14.6084 8.60843 16.8077 8.59935 18.2797 9.13822L20.1561 9.82534C20.7858 10.0553 20.7858 10.9447 20.1561 11.1747L18.2797 11.8618C16.8077 12.4007 14.6084 12.3916 13.5 13.5C12.3916 14.6084 12.4006 16.8077 11.8618 18.2798L11.1746 20.1562C10.9446 20.7858 10.0553 20.7858 9.82531 20.1562L9.13819 18.2798C8.59932 16.8077 8.60843 14.6084 7.5 13.5C6.39157 12.3916 4.19225 12.4007 2.72023 11.8618L0.843814 11.1747C0.215148 10.9447 0.215148 10.0553 0.843814 9.82534L2.72023 9.13822C4.19225 8.59935 6.39157 8.60843 7.5 7.5C8.60843 6.39157 8.59932 4.19229 9.13819 2.72026L9.82531 0.843845Z" />
          </motion.svg>
        ))}

      <span className="sparkles__content">{children}</span>
    </span>
  );
};
