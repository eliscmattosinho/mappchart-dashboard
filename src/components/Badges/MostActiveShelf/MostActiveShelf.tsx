interface MostActiveShelfProps {
  value: string;
}

const MostActiveShelf = ({ value }: MostActiveShelfProps) => {
  return (
    <div className="badge-card flex flex-col items-center p-4 bg-white/10 rounded-xl border border-white/20 w-full max-w-fit">
      <span className="text-xs uppercase tracking-widest text-white/60 mb-1">
        Estante mais ativa
      </span>
      <h2 className="text-2xl font-bold text-white philosopher-regular">
        {value}
      </h2>

      <div className="h-1 w-10 bg-orange-500 mt-2 rounded-full" />
    </div>
  );
};

export default MostActiveShelf;
