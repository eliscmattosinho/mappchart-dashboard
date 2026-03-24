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
      className="-mt-1 font-mono text-white text-center text-sm underline opacity-65 hover:opacity-100 transition-opacity cursor-pointer"
    >
      Não tenho dados, mas quero ver.
    </a>
  );
};
