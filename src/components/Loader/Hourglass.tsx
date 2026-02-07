import { motion, useCycle } from "framer-motion";
import "./Hourglass.scss";

const PARTICLE_COUNT = 16;
const BASE_SIZE = 220;

/**
 * Pseudo-random (pure)
 */
function pseudoRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

interface HourglassProps {
  size?: number;
}

export default function Hourglass({ size = 220 }: HourglassProps) {
  const [flipped, cycleFlipped] = useCycle(false, true);

  /**
   * Escala proporcional com limite mínimo
   * Mantém o comportamento sem colapsar
   */
  const fieldScale = Math.max(size / BASE_SIZE, 0.35);

  return (
    <div
      className="hourglass-wrapper"
      style={{ "--size": `${size}px` } as React.CSSProperties}
    >
      {/* PARTÍCULAS */}
      {Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
        const r1 = pseudoRandom(i * 1.1);
        const r2 = pseudoRandom(i * 2.3);
        const r3 = pseudoRandom(i * 3.7);
        const r4 = pseudoRandom(i * 5.9);

        const side = i % 2 === 0 ? -1 : 1;

        const baseY = r3 * 120 - 60;

        return (
          <motion.span
            key={i}
            className="particle"
            style={{
              width: 4 + r1 * 6,
              height: 4 + r1 * 6,
            }}
            initial={{
              x: side * (40 + r2 * 40) * fieldScale,
              y: baseY * fieldScale,
            }}
            animate={{
              y: [
                baseY * fieldScale,
                (baseY - 12) * fieldScale,
                baseY * fieldScale,
              ],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 2.5 + r4 * 2,
              ease: "easeInOut",
              repeat: Infinity,
              delay: r1 * 2,
            }}
          />
        );
      })}

      {/* ARCOS */}
      <div className="arc arc-top" />
      <div className="arc arc-bottom" />

      {/* AMPULHETA */}
      <motion.div
        className="hourglass"
        animate={{ rotate: flipped ? 180 : 0 }}
        transition={{ duration: 4.5, ease: "easeInOut" }}
        onAnimationComplete={() => cycleFlipped()}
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
        <motion.div
          className="sand-stream"
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* VIDRO */}
        <div className="glass-shape top" />
        <div className="glass-shape bottom" />
      </motion.div>
    </div>
  );
}
