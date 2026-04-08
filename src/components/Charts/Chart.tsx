import React, { useRef, useEffect, useState, memo } from "react";
import ReactECharts from "echarts-for-react";
import type { EChartsOption } from "echarts-for-react";
import "./Chart.scss";

interface ChartProps {
  option: EChartsOption;
  height?: string | number;
  width?: string | number;
  theme?: string | object;
  notMerge?: boolean;
  lazyUpdate?: boolean;
  loading?: boolean;
}

const Chart: React.FC<ChartProps> = ({
  option,
  height = "400px",
  width = "100%",
  theme,
  notMerge = true,
  lazyUpdate = true,
  loading = false,
}) => {
  const chartRef = useRef<ReactECharts>(null);
  const [isReadyToRender, setIsReadyToRender] = useState(false);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      setIsReadyToRender(true);
    });

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, []);

  // Efeito para Gerenciar o Resize (Debounced)
  useEffect(() => {
    if (!isReadyToRender || !chartRef.current) return;

    const chartInstance = chartRef.current.getEchartsInstance();

    let resizeTimer: number;

    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (chartInstance && !chartInstance.isDisposed()) {
          chartInstance.resize({
            animation: {
              duration: 200,
            },
          });
        }
      }, 100);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimer);
    };
  }, [isReadyToRender]);

  useEffect(() => {
    if (!isReadyToRender || !chartRef.current) return;
    const chartInstance = chartRef.current.getEchartsInstance();

    if (loading) {
      chartInstance.showLoading("default", {
        text: "Carregando...",
        color: "var(--folder-color, #5B21B6)",
        textColor: "var(--text-color, #141414)",
        maskColor: "rgba(255, 255, 255, 0.8)",
        zlevel: 0,
      });
    } else {
      chartInstance.hideLoading();
    }
  }, [loading, isReadyToRender]);

  const containerStyle = {
    height,
    width,
    position: "relative" as const,
    overflow: "hidden" as const,
  };

  return (
    <div className="chart-container" style={containerStyle}>
      {isReadyToRender ? (
        <ReactECharts
          ref={chartRef}
          option={option}
          style={{ height: "100%", width: "100%" }}
          theme={theme}
          notMerge={notMerge}
          lazyUpdate={lazyUpdate}
          opts={{ renderer: "canvas" }}
        />
      ) : (
        <div
          className="chart-placeholder"
          style={{ height: "100%", width: "100%" }}
        />
      )}
    </div>
  );
};

export default memo(Chart);
