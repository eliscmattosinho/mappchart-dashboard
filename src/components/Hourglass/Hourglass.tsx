import { motion, useCycle, useReducedMotion, useInView } from "motion/react";
import { useMemo, useRef, memo } from "react";
import "./Hourglass.scss";

const PARTICLE_COUNT = 16;
const BASE_SIZE = 220;

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

interface HourglassProps {
  size?: number;
}

type Particle = {
  id: string;
  r1: number;
  r2: number;
  r4: number;
  side: number;
  baseY: number;
};

const Hourglass = memo(function Hourglass({ size = 220 }: HourglassProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(wrapperRef, {
    once: true,
    margin: "-80px",
  });

  const [flipped, cycleFlipped] = useCycle(false, true);
  const shouldReduceMotion = useReducedMotion();

  const fieldScale = Math.max(size / BASE_SIZE, 0.35);

  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: PARTICLE_COUNT }, (_, i) => {
      const r1 = pseudoRandom(i * 1.1);
      const r2 = pseudoRandom(i * 2.3);
      const r3 = pseudoRandom(i * 3.7);
      const r4 = pseudoRandom(i * 5.9);

      return {
        id: `particle-${i}`,
        r1,
        r2,
        r4,
        side: i % 2 === 0 ? -1 : 1,
        baseY: r3 * 120 - 60,
      };
    });
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="hourglass-wrapper"
      style={{ "--size": `${size}px` } as React.CSSProperties}
    >
      {/* PARTÍCULAS */}
      {isInView &&
        !shouldReduceMotion &&
        particles.map(({ id, r1, r2, r4, side, baseY }) => (
          <motion.span
            key={id}
            className="particle"
            style={{
              width: 4 + r1 * 6,
              height: 4 + r1 * 6,
              willChange: "transform, opacity",
            }}
            initial={{
              x: side * (40 + r2 * 40) * fieldScale,
              y: baseY * fieldScale,
              opacity: 0,
            }}
            animate={{
              y: [
                baseY * fieldScale,
                (baseY - 12) * fieldScale,
                baseY * fieldScale,
              ],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2.5 + r4 * 2,
              ease: "easeInOut",
              repeat: Infinity,
              delay: r1 * 2,
            }}
          />
        ))}

      {/* ARCOS */}
      <div className="arc arc-top" />
      <div className="arc arc-bottom" />

      {/* AMPULHETA */}
      {isInView && (
        <motion.div
          className="hourglass"
          animate={{ rotate: flipped ? 180 : 0 }}
          transition={{ duration: 4.5, ease: "easeInOut" }}
          onAnimationComplete={() => cycleFlipped()}
          style={{ willChange: "transform" }}
        >
          {/* AREIA */}
          <motion.div
            className="sand top"
            animate={{
              height: flipped ? "4%" : "22%",
              opacity: flipped ? 0 : 1,
            }}
            transition={{ duration: 4.5, ease: "linear" }}
          />

          <motion.div
            className="sand bottom"
            animate={{
              height: flipped ? "26%" : "4%",
              opacity: flipped ? 1 : 0,
            }}
            transition={{ duration: 4.5, ease: "linear" }}
          />

          {/* FLUXO */}
          {!shouldReduceMotion && (
            <motion.div
              className="sand-stream"
              animate={{ opacity: [0, 1, 0] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}

          <div className="glass-shape top" />
          <div className="glass-shape bottom" />
        </motion.div>
      )}
    </div>
  );
});

export default Hourglass;
