import "./StateProcess.css";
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
    { id: "upload", label: "Recebendo arquivo CSV", status: "completed" },
    { id: "parsing", label: "Convertendo arquivo", status: "completed" },
    { id: "validation", label: "Validando dados", status: "completed" },
    { id: "normalization", label: "Normalizando campos", status: "active" },
    { id: "deduplication", label: "Removendo duplicatas", status: "pending" },
    { id: "aggregation", label: "Indexando períodos", status: "pending" },
    { id: "metrics", label: "Calculando métricas", status: "pending" },
    { id: "charts", label: "Construindo gráficos", status: "pending" },
    { id: "finalizing", label: "Finalizando dashboard", status: "pending" },
];

export default function StateProcess({
    steps,
    variant = "runtime",
}: StateProcessProps) {
    const displaySteps = variant === "demo" ? DEMO_STEPS : (steps ?? DEMO_STEPS);

    const activeIndex = displaySteps.findIndex(
        (step) => step.status === "active",
    );

    const visibleSteps =
        activeIndex >= 0 ? displaySteps.slice(activeIndex, activeIndex + 2) : [];

    return (
        <div className="bg-[rgba(85,60,132,0.4)] shadow-[10px_10px_12px_rgba(0,0,0,0.25)] backdrop-blur-xs rounded-md px-10 py-5">
            <div className="flex flex-col gap-6">
                <h3 className="w-full text-xl philosopher-bold text-center">
                    Carregando seus dados...
                </h3>

                <div className="steps-container">
                    {visibleSteps.map((step) => (
                        <div key={step.id} className="step-item slide-in">
                            <div className={`paw-wrapper ${step.status}`}>
                                <img src={Paw} alt="paw" className="paw-icon" />
                            </div>

                            <span className={`step-label ${step.status}`}>{step.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
