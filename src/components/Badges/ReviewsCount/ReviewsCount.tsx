interface ReviewsCountProps {
  count: number;
}

const ReviewsCount = ({ count }: ReviewsCountProps) => {
  const suffix = count <= 1 ? "escrita" : "escritas";

  return (
    <div className="badge-item flex flex-col items-center justify-center p-4">
      <span className="badge-label text-white/70 text-sm uppercase tracking-wider mb-2">
        Resenhas
      </span>
      <div className="badge-value-container flex items-baseline gap-1">
        <h3 className="text-4xl font-bold text-white philosopher-bold">
          {count}
        </h3>
        <span className="text-white/50 text-xs uppercase tracking-tight">
          {suffix}
        </span>
      </div>
      <p className="text-[10px] text-white/40 mt-1 italic">
        Comentários registrados
      </p>
    </div>
  );
};

export default ReviewsCount;
