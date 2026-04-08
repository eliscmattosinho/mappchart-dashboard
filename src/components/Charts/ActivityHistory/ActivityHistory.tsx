import React from "react";
import { Activity } from "lucide-react";

import ChartContainer from "@/components/ChartContainer/ChartContainer";
import Chart from "@components/Charts/Chart";

import type { ActivityHistoryProps } from "../charts.types";
import { useActivityHistoryConfig } from "./useActivityHistoryConfig";

const ActivityHistory: React.FC<ActivityHistoryProps> = ({ data }) => {
  const option = useActivityHistoryConfig(data);

  const BadgeTag = (
    <div className="flex items-center justify-center px-3 py-1 bg-purple-500/45 rounded-full border border-purple-500/50">
      <span className="text-[12px] text-white/75 font-mono uppercase tracking-widest">
        Páginas / Tempo
      </span>
    </div>
  );

  return (
    <ChartContainer
      title="Fluxo de leitura"
      icon={<Activity size={20} />}
      infoText="Volume de páginas por período"
      tag={BadgeTag}
      className="flex-1 max-w-none"
    >
      <Chart
        option={option}
        height="256px"
        width="100%"
        notMerge={true}
        lazyUpdate={true}
      />
    </ChartContainer>
  );
};

export default React.memo(ActivityHistory);
