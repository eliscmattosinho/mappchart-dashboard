import type { ReadingPaceProps } from "@badges/badges.types";

const ReadingPace = ({ status }: ReadingPaceProps) => {
  const isInactive = status === "Inativo";

  return (
    <div className="badge-item flex flex-col items-center justify-center px-6 py-3 border-l border-r border-white/15">
      <p className="badge-label text-white/65 text-sm font-mono font-medium uppercase tracking-wider mb-3">
        Ritmo de leitura
      </p>

      <h3
        className={`text-2xl font-bold philosopher-bold px-4 py-2 rounded-full border transition-all duration-500 ${isInactive
            ? "text-white/30 bg-white/15 border-white/15"
            : "text-white bg-white/10 border-white/5 shadow-sm"
          }`}
      >
        {status}
      </h3>

      <div className="flex items-center gap-1 mt-3">
        <span
          className={`flex h-2 w-2 rounded-full transition-colors duration-500 ${isInactive ? "bg-white/50" : "bg-green-500 animate-pulse"
            }`}
        ></span>

        <span
          className={`text-[12px] font-mono tracking-tighter uppercase transition-colors duration-500 ${isInactive ? "text-white/50" : "text-white/65"
            }`}
        >
          {isInactive ? "Sem atividade" : "Status ativo"}
        </span>
      </div>
    </div>
  );
};

export default ReadingPace;
