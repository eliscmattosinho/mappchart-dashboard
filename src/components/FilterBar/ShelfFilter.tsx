import { Filter } from "lucide-react";

interface ShelfFilterProps {
    shelves: string[];
    selected: string;
    onChange: (shelf: string) => void;
}

const ShelfFilter = ({ shelves, selected, onChange }: ShelfFilterProps) => {
    return (
        <div className="flex items-center gap-3 bg-white/5 py-2 px-2 min-[481px]:px-4 w-fit rounded-md border border-white/10 justify-start transition-all hover:bg-white/8">
            <Filter size={14} className="text-white" />
            <select
                id="shelf-select"
                value={selected}
                name="shelf"
                onChange={(e) => onChange(e.target.value)}
                className="bg-transparent text-white text-sm focus:outline-none cursor-pointer font-mono text-ellipsis max-w-42"
            >
                {shelves.map((shelf) => (
                    <option key={shelf} value={shelf} className="bg-[#1A1625] text-white">
                        {shelf === "all" ? "Todas as estantes" : shelf}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default ShelfFilter;
