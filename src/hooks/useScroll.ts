import { useEffect, useRef } from "react";

interface ScrollProps {
    isLoading: boolean;
    hasData: boolean;
}

export const useScroll = ({ isLoading, hasData }: ScrollProps) => {
    const elementRef = useRef<HTMLElement>(null);
    const prevIsLoading = useRef(false);

    useEffect(() => {
        if (prevIsLoading.current === true && isLoading === false && hasData) {
            const timer = setTimeout(() => {
                elementRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }, 100);

            return () => clearTimeout(timer);
        }

        prevIsLoading.current = isLoading;
    }, [isLoading, hasData]);

    return elementRef;
};
