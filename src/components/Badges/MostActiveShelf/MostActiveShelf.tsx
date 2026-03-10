import type { MostActiveShelfProps } from "@badges/badges.types";

const MostActiveShelf = ({ value }: MostActiveShelfProps) => {
  return (
    <div className="badge-card flex flex-col items-center p-6 bg-white/10 rounded-xl border border-white/25 w-full max-w-fit">
      <p className="text-xs font-medium uppercase font-mono tracking-widest text-white/65 mb-3">
        Estante mais ativa
      </p>
      <h2 className="text-xl font-bold text-white philosopher-bold">
        {value}
      </h2>

      <div className="h-1 w-10 bg-orange-500 mt-2 rounded-full" />
    </div>
  );
};

export default MostActiveShelf;
