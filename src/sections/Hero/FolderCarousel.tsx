import { motion, useReducedMotion } from "motion/react";
import {
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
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
    x: number;
    y: number;
    scale: number;
    opacity: number;
    zIndex: number;
  }
> = {
  left: { x: -160, y: -35, scale: 0.9, opacity: 0.75, zIndex: 2 },
  center: { x: 0, y: 0, scale: 1, opacity: 1, zIndex: 3 },
  right: { x: 160, y: -30, scale: 0.8, opacity: 0.5, zIndex: 1 },
};

export default function FolderCarousel({
  items,
  autoplayInterval = 3000,
  idleDelay = 4000,
}: FolderCarouselProps) {
  const [centerIndex, setCenterIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  // timestamp da última interação
  const lastInteractionRef = useRef<number>(0);

  useEffect(() => {
    lastInteractionRef.current = Date.now();
  }, []);

  /**
   * Avanço circular
   */
  const advance = useCallback(
    (offset: number) => {
      setCenterIndex((prev) => (prev + offset + items.length) % items.length);
    },
    [items.length],
  );

  /**
   * Autoplay com idle controlado
   */
  useEffect(() => {
    if (items.length < 3 || shouldReduceMotion) return;

    const id = window.setInterval(() => {
      const now = Date.now();
      const idleTime = now - lastInteractionRef.current;

      if (idleTime >= idleDelay) {
        advance(1);
      }
    }, autoplayInterval);

    return () => clearInterval(id);
  }, [items.length, autoplayInterval, idleDelay, advance, shouldReduceMotion]);

  /**
   * Acesso circular
   */
  const getItem = useCallback(
    (offset: number) =>
      items[(centerIndex + offset + items.length) % items.length],
    [items, centerIndex],
  );

  /**
   * Itens visíveis
   */
  const visible = useMemo(
    () => [
      { item: getItem(1), position: "left", offset: 1 },
      { item: getItem(0), position: "center", offset: 0 },
      { item: getItem(-1), position: "right", offset: -1 },
    ],
    [getItem],
  );

  /**
   * Interação manual (tap / click)
   */
  const handleSelect = useCallback(
    (offset: number) => {
      lastInteractionRef.current = Date.now();
      advance(offset);
    },
    [advance],
  );

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: 500, height: 260 }}
    >
      {visible.map(({ item, position, offset }) => {
        const animation = POSITIONS[position as Position];

        return (
          <motion.div
            key={item.id}
            className="absolute cursor-pointer"
            animate={
              shouldReduceMotion ? { opacity: animation.opacity } : animation
            }
            transition={{
              duration: 0.6,
              ease: "easeInOut",
            }}
            style={{
              zIndex: animation.zIndex,
              willChange: "transform, opacity",
            }}
            onClick={() => handleSelect(offset)}
          >
            {item.content}
          </motion.div>
        );
      })}
    </div>
  );
}
