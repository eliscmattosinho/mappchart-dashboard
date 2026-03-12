import { motion, useReducedMotion } from "motion/react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface CarouselItem {
  id: number | string;
  content: ReactNode;
}

interface FolderCarouselProps {
  items: CarouselItem[];
  autoplayInterval?: number;
  idleDelay?: number;
}

type Position = "left" | "center" | "right";

const POSITIONS: Record<
  Position,
  {
    x: string | number;
    y: number;
    scale: number;
    opacity: number;
    zIndex: number;
    filter: string;
  }
> = {
  left: {
    x: "-70%",
    y: -20,
    scale: 0.85,
    opacity: 0.4,
    zIndex: 10,
    filter: "blur(2px)",
  },
  center: {
    x: "0%",
    y: 0,
    scale: 1.1,
    opacity: 1,
    zIndex: 30,
    filter: "blur(0px)",
  },
  right: {
    x: "70%",
    y: -20,
    scale: 0.85,
    opacity: 0.4,
    zIndex: 20,
    filter: "blur(2px)",
  },
};

export default function FolderCarousel({
  items,
  autoplayInterval = 4000,
  idleDelay = 5000,
}: FolderCarouselProps) {
  const [centerIndex, setCenterIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const lastInteractionRef = useRef<number | null>(null);

  useEffect(() => {
    lastInteractionRef.current = Date.now();
  }, []);

  const advance = useCallback(
    (offset: number) => {
      setCenterIndex((prev) => (prev + offset + items.length) % items.length);
    },
    [items.length],
  );

  useEffect(() => {
    if (items.length < 3 || shouldReduceMotion) return;

    const id = setInterval(() => {
      const now = Date.now();
      const lastInteraction = lastInteractionRef.current ?? now;

      if (now - lastInteraction >= idleDelay) {
        advance(1);
      }
    }, autoplayInterval);

    return () => clearInterval(id);
  }, [items.length, autoplayInterval, idleDelay, advance, shouldReduceMotion]);

  const getItem = useCallback(
    (offset: number) =>
      items[(centerIndex + offset + items.length) % items.length],
    [items, centerIndex],
  );

  const visible = useMemo(
    () => [
      { item: getItem(-1), position: "left", offset: -1 },
      { item: getItem(0), position: "center", offset: 0 },
      { item: getItem(1), position: "right", offset: 1 },
    ],
    [getItem],
  );

  const handleSelect = useCallback(
    (offset: number) => {
      lastInteractionRef.current = Date.now();
      if (offset !== 0) advance(offset);
    },
    [advance],
  );

  return (
    <div className="relative flex items-center justify-center w-full max-w-150 h-75 mx-auto">
      {visible.map(({ item, position, offset }) => {
        const config = POSITIONS[position as Position];

        return (
          <motion.div
            key={item.id}
            className="absolute will-change-transform"
            initial={false}
            animate={{
              x: config.x,
              y: config.y,
              scale: config.scale,
              opacity: config.opacity,
              filter: config.filter,
              zIndex: config.zIndex,
            }}
            whileHover={{
              y: config.y - (offset !== 0 ? 10 : 0),
              scale: config.scale * (offset === 0 ? 1.02 : 1),
              opacity: offset !== 0 ? config.opacity + 0.2 : config.opacity,
            }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
            }}
            onClick={() => handleSelect(offset)}
            style={{
              cursor: offset === 0 ? "default" : "pointer",
            }}
          >
            <div className="relative">{item.content}</div>
          </motion.div>
        );
      })}
    </div>
  );
}
