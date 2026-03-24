import { generateAndDownloadCSV } from "@/utils/csvGenerator";

export const DemoLink = () => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    generateAndDownloadCSV();
  };

  return (
    <a
      href="#"
      onClick={handleClick}
      className="-mt-4 font-mono text-white text-[12px] underline opacity-65 hover:opacity-100 transition-opacity cursor-pointer"
    >
      Não tenho dados, mas quero ver.
    </a>
  );
};
