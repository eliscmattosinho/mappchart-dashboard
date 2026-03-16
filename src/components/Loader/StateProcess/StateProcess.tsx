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
  { id: "1", label: "Iniciando processo", status: "completed" },
  { id: "2", label: "Lendo arquivos", status: "active" },
  { id: "3", label: "Finalizando", status: "pending" },
];

export default function StateProcess({
  steps,
  variant = "runtime",
}: StateProcessProps) {
  const displaySteps = variant === "demo" ? DEMO_STEPS : (steps ?? DEMO_STEPS);
  const activeIndex = displaySteps.findIndex((s) => s.status === "active");

  const getVisibleSteps = () => {
    if (activeIndex >= 0) return displaySteps.slice(0, activeIndex + 2);
    const completedCount = displaySteps.filter(
      (s) => s.status === "completed",
    ).length;
    return displaySteps.slice(0, Math.max(2, completedCount + 1));
  };

  const visibleSteps = getVisibleSteps();

  return (
    <div className="relative z-10 bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl rounded-2xl p-8 min-w-85 transition-all duration-700">
      <div className="flex flex-col gap-8">
        <div className="space-y-10 text-center">
          <h3 className="text-xl font-semibold tracking-tight text-white/90">
            Processando requisição
          </h3>
        </div>

        <div className="flex flex-col gap-5">
          {visibleSteps.map((step) => (
            <div
              key={step.id}
              className={`flex items-center gap-4 transition-all duration-500 ${step.status === "pending"
                  ? "opacity-25 scale-95"
                  : "opacity-100 scale-100"
                }`}
            >
              <div className="relative">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-500 ${step.status === "completed"
                      ? "bg-purple-600/30 border-purple-400/60 shadow-[0_0_10px_rgba(168,85,247,0.2)]"
                      : step.status === "active"
                        ? "bg-indigo-500/30 border-indigo-400 animate-pulse shadow-[0_0_15px_rgba(99,102,241,0.4)]"
                        : "bg-white/5 border-white/10"
                    }`}
                >
                  <img
                    src={Paw}
                    className={`w-5 h-5 transition-all ${step.status === "completed"
                        ? "opacity-100"
                        : "opacity-40 grayscale"
                      }`}
                    alt="status"
                  />
                </div>
                {step.status === "active" && (
                  <div className="absolute -inset-1 bg-indigo-500/20 rounded-full blur-sm" />
                )}
              </div>

              <span
                className={`text-sm font-medium tracking-wide transition-colors ${step.status === "active" ? "text-indigo-200" : "text-white/75"
                  }`}
              >
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
