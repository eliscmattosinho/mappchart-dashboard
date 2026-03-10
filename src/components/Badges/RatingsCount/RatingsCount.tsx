import type { RatingsCountProps } from "@badges/badges.types";

const RatingsCount = ({ count }: RatingsCountProps) => {
  return (
    // @TODO: incluir abandonados na contagem [apenas] por select

    <div className="badge-item flex flex-col items-center justify-center p-4">
      <span className="badge-label text-white/70 text-sm font-mono font-medium uppercase tracking-wider mb-1">
        Avaliações
      </span>
      <div className="badge-value-container flex items-baseline gap-1">
        <h3 className="text-3xl font-bold text-white philosopher-bold">
          {count}
        </h3>
        <span className="text-white/65 text-xs">qtd</span>
      </div>
      <p className="text-[10px] text-white/65 mt-1 italic lowercase">
        Inclui abandonados {">="} 0
      </p>
    </div>
  );
};

export default RatingsCount;
