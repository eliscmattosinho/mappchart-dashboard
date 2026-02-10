import React, {
  type ReactNode,
  useLayoutEffect,
  useRef,
  useState,
  useCallback,
} from "react";
import { motion } from "framer-motion";
import "./Sparkles.scss";

// Types
const COLORS = ["first", "second", "third", "fourth"] as const;
type SparkleColor = (typeof COLORS)[number];

type Sparkle = {
  id: number;
  life: number;
  x: number;
  y: number;
  maxScale: number;
  duration: number;
  delay: number;
  color: SparkleColor;
};

interface SparklesProps {
  children: ReactNode;
  count?: number;
  className?: string;
}

// Utils
function random(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function generateSparkle(
  id: number,
  width: number,
  height: number,
  life = 0,
): Sparkle {
  const zone = Math.random();

  let x: number;
  let y: number;

  if (zone < 0.3) {
    // borda
    const axis = Math.random() < 0.5 ? "vertical" : "horizontal";

    if (axis === "vertical") {
      x = random(-12, width + 12);
      y =
        Math.random() < 0.5
          ? random(-14, -4) // top
          : random(height + 4, height + 14); // bottom
    } else {
      y = random(-12, height + 12);
      x =
        Math.random() < 0.5
          ? random(-14, -4) // left
          : random(width + 4, width + 14); // right
    }
  } else if (zone < 0.85) {
    // inside
    x = random(0, width);
    y = random(0, height);
  } else {
    // outside (soft)
    x = random(-10, width + 10);
    y = random(-10, height + 10);
  }

  const r = Math.random();
  let maxScale: number;

  if (r < 0.07) {
    maxScale = random(1.5, 1.85); // wow
  } else if (r < 0.25) {
    maxScale = random(1.15, 1.35); // meh
  } else {
    maxScale = random(0.85, 1.05); // low
  }

  const cappedLife = life % 10;

  return {
    id,
    life,
    x,
    y,
    maxScale,
    duration: random(1.6, 2.6),
    delay: random(0, 0.3) + cappedLife * random(0.2, 0.6),
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  };
}

// @TODO: annother way whithout life-based keys

// Component
export const Sparkles: React.FC<SparklesProps> = ({
  children,
  count = 12,
  className = "",
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const rectRef = useRef<DOMRect | null>(null);

  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  // medição inicial + create
  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    rectRef.current = rect;

    setSparkles(
      Array.from({ length: count }, (_, i) =>
        generateSparkle(i, rect.width, rect.height),
      ),
    );
  }, [count]);

  // apenas atualiza métricas
  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver(() => {
      rectRef.current = containerRef.current!.getBoundingClientRect();
    });

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  // Respawn individual
  const respawn = useCallback((sparkle: Sparkle) => {
    if (!rectRef.current) return;

    setSparkles((prev) =>
      prev.map((s) =>
        s.id === sparkle.id
          ? generateSparkle(
            s.id,
            rectRef.current!.width,
            rectRef.current!.height,
            s.life + 1,
          )
          : s,
      ),
    );
  }, []);

  return (
    <span ref={containerRef} className={`sparkles ${className}`}>
      {sparkles.map((s) => (
        <motion.svg
          key={`${s.id}-${s.life}`}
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
          }}
          onAnimationComplete={() => respawn(s)}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none",
          }}
        >
          <path d="M9.82531 0.843845C10.0553 0.215178 10.9446 0.215178 11.1746 0.843845L11.8618 2.72026C12.4006 4.19229 12.3916 6.39157 13.5 7.5C14.6084 8.60843 16.8077 8.59935 18.2797 9.13822L20.1561 9.82534C20.7858 10.0553 20.7858 10.9447 20.1561 11.1747L18.2797 11.8618C16.8077 12.4007 14.6084 12.3916 13.5 13.5C12.3916 14.6084 12.4006 16.8077 11.8618 18.2798L11.1746 20.1562C10.9446 20.7858 10.0553 20.7858 9.82531 20.1562L9.13819 18.2798C8.59932 16.8077 8.60843 14.6084 7.5 13.5C6.39157 12.3916 4.19225 12.4007 2.72023 11.8618L0.843814 11.1747C0.215148 10.9447 0.215148 10.0553 0.843814 9.82534L2.72023 9.13822C4.19225 8.59935 6.39157 8.60843 7.5 7.5C8.60843 6.39157 8.59932 4.19229 9.13819 2.72026L9.82531 0.843845Z" />
        </motion.svg>
      ))}

      <span className="sparkles__content">{children}</span>
    </span>
  );
};
