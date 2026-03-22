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

export default function DashboardLayout({
  badges,
  charts,
  onShelfChange,
}: DashboardLayoutProps) {
  return (
    <div className="w-full max-w-350 mx-auto p-4 md:p-6 lg:p-10">
      <Suspense
        fallback={
          <div className="flex h-96 items-center justify-center text-white philosopher-bold animate-pulse">
            Carregando visualizações...
          </div>
        }
      >
        {/* Grid System:
            - Mobile: 1 col
            - Tablet (md): 2 cols
            - Desktop (xl): 3 cols
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 w-full gap-10 md:gap-8 lg:gap-10">
          {/* Lista de leitura */}
          <div className="md:order-1">
            <ReadingList items={charts.readingList} />
          </div>

          {/* Progresso + Formato de consumo */}
          <div className="flex flex-col gap-10 md:gap-8 lg:gap-10 md:order-2">
            <ReadingProgress data={charts.readingProgress} />
            <ReadByFormat items={charts.formatDistribution} />
          </div>

          {/* Grupo de Badges
              Tablet: Ocupa 2 colunas e agrupa os 4 badges
              Desktop: Volta para 1 coluna com os 2 primeiros badges
          */}
          <div className="md:col-span-2 xl:col-span-1 md:order-5 xl:order-3 bg-white/2 md:bg-white/4 xl:bg-transparent rounded-3xl p-4 md:p-10 xl:p-0 border border-white/5 xl:border-none">
            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-2 xl:flex xl:flex-col gap-10 md:gap-8 lg:gap-10 h-full">
              {/* G1: Resenhas e Avaliações */}
              <div className="flex flex-col items-center justify-around gap-10 md:gap-8 lg:gap-8 h-full mb-20">
                <ReviewsCount count={badges.reviewsCount} />
                <RatingsCount count={badges.ratingsCount} />
              </div>

              {/* G2 Mobile: Estante e Ritmo (Sobe para cá apenas no Tablet/Mobile) */}
              <div className="flex flex-col md:flex xl:hidden items-center justify-around gap-10 md:gap-8 lg:gap-10">
                <MostActiveShelf value={badges.mostActiveShelf} />
                <ReadingPace status={badges.readingRhythm} />
              </div>
            </div>
          </div>

          {/* Atividade de Leitura (Lidos vs Não Lidos) */}
          <div className="md:order-3 xl:order-4">
            <ReadingActivity
              data={charts.readVsUnread}
              onShelfChange={onShelfChange}
            />
          </div>

          {/* G2 - DESKTOP SOLO (Estante e Ritmo)
              Apenas Desktop, mantendo xl:order-5
          */}
          <div className="hidden xl:flex flex-col items-center justify-around gap-10 xl:order-5">
            <MostActiveShelf value={badges.mostActiveShelf} />
            <ReadingPace status={badges.readingRhythm} />
          </div>

          {/* Progresso médio por formato */}
          <div className="md:order-4 xl:order-6">
            <AverageProgByFormat data={charts.averageProgressByFormat} />
          </div>

          {/* Distribuição de notas */}
          <div className="md:order-6 xl:order-7">
            <OverallRatings data={charts.ratingDistribution} />
          </div>

          {/* Ranking de autores */}
          <div className="md:order-7 xl:order-8">
            <AuthorsByPeriod items={charts.authorRanking} />
          </div>

          {/* Fluxo de leitura Tablet -> expansão total (col-span-2) */}
          <div className="md:col-span-2 xl:col-span-1 md:order-8 xl:order-9">
            <ActivityHistory data={charts.activityHistory} />
          </div>
        </div>
      </Suspense>
    </div>
  );
}
