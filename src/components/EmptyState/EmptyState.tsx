import { lazy, Suspense } from "react";

const Hourglass = lazy(() => import("@/components/Hourglass/Hourglass"));

interface EmptyStateProps {
    message: string;
}

export default function EmptyState({ message }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center p-10 text-white/85 gap-2">
            <p className="font-mono text-xl text-center">{message}</p>

            <Suspense fallback={null}>
                <Hourglass size={240} />
            </Suspense>

            <p className="font-mono text-sm text-center opacity-80">Mas ainda dá tempo de registrar...</p>
        </div>
    );
}
