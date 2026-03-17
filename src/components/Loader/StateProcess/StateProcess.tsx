import Paw from "@detail/paw.svg";

type StepStatus = "pending" | "active" | "completed" | "error";

interface Step {
  id: string;
  label: string;
  status: StepStatus;
}

interface StateProcessProps {
  steps?: Step[];
  variant?: "runtime" | "demo";
}

const DEMO_STEPS: Step[] = [
  { id: "upload", label: "Iniciando processo", status: "completed" },
  { id: "metrics", label: "Gerando indicadores e gráficos", status: "active" },
];

export default function StateProcess({
  steps,
  variant = "runtime",
}: StateProcessProps) {
  const displaySteps = variant === "demo" ? DEMO_STEPS : (steps ?? DEMO_STEPS);
  const metricsStep = displaySteps.find((s) => s.id === "metrics");

  const isFinalPhase =
    metricsStep &&
    (metricsStep.status === "active" || metricsStep.status === "completed");
  const isDone = metricsStep?.status === "completed";

  const getVisibleSteps = () => {
    if (isFinalPhase) return [metricsStep];
    const activeIndex = displaySteps.findIndex((s) => s.status === "active");
    if (activeIndex >= 0) return displaySteps.slice(0, activeIndex + 2);
    return displaySteps.slice(
      0,
      Math.max(
        2,
        displaySteps.filter((s) => s.status === "completed").length + 1,
      ),
    );
  };

  const visibleSteps = getVisibleSteps();

  return (
    <div
      className={`relative z-10 bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl rounded-2xl p-10 min-w-90 transition-all duration-1000 ease-in-out ${isDone ? "scale-105" : "scale-100"
        }`}
    >
      <div className="flex flex-col gap-8">
        <div className="space-y-6 text-center">
          <h3 className="text-2xl font-semibold tracking-tight text-white philosopher-bold transition-all duration-700">
            {isDone
              ? "Tudo pronto!"
              : isFinalPhase
                ? "Finalizando análise"
                : "Processando requisição"}
          </h3>
        </div>

        <div className="flex flex-col gap-5">
          {visibleSteps.map((step) => {
            if (!step) return null;

            return (
              <div
                key={step.id}
                className={`flex items-center gap-4 transition-all duration-1000 ${isFinalPhase ? "flex-col justify-center py-8" : ""
                  }`}
              >
                <div className="relative">
                  <div
                    className={`rounded-full flex items-center justify-center border transition-all duration-1000 ${isFinalPhase ? "w-28 h-28" : "w-11 h-11"
                      } ${step.status === "completed"
                        ? "bg-purple-600/50 border-purple-400 shadow-[0_0_60px_rgba(168,85,247,0.6)]"
                        : step.status === "active"
                          ? "bg-indigo-500/30 border-indigo-400 animate-pulse shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                          : "bg-white/5 border-white/10"
                      }`}
                  >
                    <img
                      src={Paw}
                      className={`transition-all duration-1000 ${isFinalPhase ? "w-12 h-12" : "w-6 h-6"
                        } ${step.status === "completed"
                          ? "opacity-100 scale-125 brightness-125"
                          : "opacity-40 grayscale"
                        }`}
                      alt="status"
                    />
                  </div>

                  {step.status === "active" && (
                    <div className="absolute -inset-4 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />
                  )}
                </div>

                <span
                  className={`font-medium tracking-wide transition-all duration-1000 ${step.status === "active"
                      ? "text-indigo-100"
                      : "text-white/80"
                    } ${isFinalPhase ? "font-mono text-base text-center mt-6" : "text-sm"}`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
