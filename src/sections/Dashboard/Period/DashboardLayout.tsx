import {
    MostActiveShelf,
    RatingsCount,
    ReadingPace,
    ReviewsCount,
} from "@badges/badges";
import { Suspense } from "react";

import {
    ActivityHistory,
    AuthorsByPeriod,
    AverageProgByFormat,
    OverallRatings,
    ReadByFormat,
    ReadingActivity,
    ReadingList,
    ReadingProgress,
} from "@charts/charts";

import type { DashboardLayoutProps } from "./dashboard.types";

export default function DashboardLayout({ badges, charts }: DashboardLayoutProps) {
  return (
    <div className="flex flex-col w-full items-center justify-center gap-10">
      <Suspense
        fallback={<div className="text-white">Carregando visualizações...</div>}
      >
        <div className="flex flex-row flex-wrap w-full items-start justify-start gap-10">
          <ReadingProgress data={charts.readingProgress} />
          <ReadingList items={charts.readingList} />

          <div className="badge-group flex flex-col items-center justify-center gap-8 flex-1">
            <ReadByFormat items={charts.formatDistribution} />
          </div>

          <div className="badge-group flex flex-col items-center justify-center gap-8 flex-1">
            <MostActiveShelf value={badges.mostActiveShelf} />
            <ReadingPace status={badges.readingRhythm} />
          </div>

          <div className="badge-group flex flex-col items-center justify-center gap-4 flex-1">
            <ReviewsCount count={badges.reviewsCount} />
            <RatingsCount count={badges.ratingsCount} />
          </div>

          <AuthorsByPeriod items={charts.authorRanking} />
          <AverageProgByFormat data={charts.averageProgressByFormat} />

          <OverallRatings data={charts.ratingDistribution} />
          <ReadingActivity data={charts.readVsUnread} />

          <ActivityHistory data={charts.activityHistory} />
        </div>
      </Suspense>
    </div>
  );
}