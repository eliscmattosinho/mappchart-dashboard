interface ReadingPaceProps {
  status: string;
}

const ReadingPace = ({ status }: ReadingPaceProps) => {
  const isInactive = status === "Inativo";

  return (
    <div className="badge-item flex flex-col items-center justify-center p-4 border-l border-r border-white/10">
      <span className="badge-label text-white/70 text-sm uppercase tracking-wider mb-2">
        Ritmo de Leitura
      </span>

      <h3
        className={`text-3xl font-bold philosopher-bold px-4 py-1 rounded-full border transition-all duration-500 ${isInactive
            ? "text-white/30 bg-white/5 border-white/5"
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
          className={`text-[10px] tracking-tighter uppercase transition-colors duration-500 ${isInactive ? "text-white/50" : "text-white/60"
            }`}
        >
          {isInactive ? "Sem atividade" : "Status Ativo"}
        </span>
      </div>
    </div>
  );
};

export default ReadingPace;
