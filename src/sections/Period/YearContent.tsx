import { lazy, Suspense } from "react";

const Hourglass = lazy(() => import("@/components/Hourglass/Hourglass"));

export default function YearContent() {
  return (
    <div className="flex flex-col w-full items-center justify-center gap-10">
      <Suspense fallback={null}>
        <div className="charts-group flex flex-col w-full items-center justify-center gap-10">
          <Hourglass size={300} />
        </div>
      </Suspense>
    </div>
  );
}
