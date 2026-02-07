import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

interface CarouselItem {
    id: number;
    content: ReactNode;
}

interface FolderCarouselProps {
    items: CarouselItem[];
    autoplayInterval?: number;
}

type Position = "left" | "center" | "right";

const positions: Record<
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

// @TODO: flow

export default function FolderCarousel({
    items,
    autoplayInterval = 3000,
}: FolderCarouselProps) {
    const [centerIndex, setCenterIndex] = useState<number>(0);

    const isHovering = useRef(false);
    const indexRef = useRef<number | null>(null);

    useEffect(() => {
        if (items.length < 3) return;

        const interval = setInterval(() => {
            if (!isHovering.current && indexRef.current === null) {
                setCenterIndex((prev) => (prev + 1) % items.length);
            }
        }, autoplayInterval);

        return () => clearInterval(interval);
    }, [items.length, autoplayInterval]);

    const getItem = (offset: number): CarouselItem =>
        items[(centerIndex + offset + items.length) % items.length];

    /**
     * Mapeamento visual FIXO:
     * esquerda  -> item anterior
     * centro    -> item atual
     * direita   -> próximo item
     */
    const visible = [
        { item: getItem(1), position: "left", offset: 1 },
        { item: getItem(0), position: "center", offset: 0 },
        { item: getItem(-1), position: "right", offset: -1 },
    ] as const;

    function handleSelect(offset: number) {
        const nextIndex = (centerIndex + offset + items.length) % items.length;

        indexRef.current = nextIndex;
        setCenterIndex(nextIndex);

        // libera autoplay depois da interação
        setTimeout(() => {
            indexRef.current = null;
        }, 800);
    }

    return (
        <div
            className="relative flex items-center justify-center"
            style={{ width: 500, height: 260 }}
            onMouseEnter={() => (isHovering.current = true)}
            onMouseLeave={() => (isHovering.current = false)}
        >
            {visible.map(({ item, position, offset }) => {
                const animation = positions[position];

                return (
                    <motion.div
                        key={item.id}
                        animate={animation}
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                        className="absolute cursor-pointer"
                        style={{ zIndex: animation.zIndex }}
                        onClick={() => handleSelect(offset)}
                    >
                        {item.content}
                    </motion.div>
                );
            })}
        </div>
    );
}
