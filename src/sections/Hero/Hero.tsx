import Folder from "@components/Folder/Folder";
import { Sparkles } from "@components/Sparkles/Sparkles";
import { useData } from "@hooks/useData";
import Header from "@sections/Header/Header";
import BooksGoal from "./BooksGoal/BooksGoal";
import { DemoLink } from "./DemoLink/DemoLink";
import FolderCarousel from "./FolderCarousel/FolderCarousel";
import "./Hero.css";

export default function Hero() {
  const { handleFileUpload, isLoading } = useData();

  return (
    <section className="hero relative min-h-dvh w-full flex flex-col overflow-hidden">
      <Header />

      <div className="hero-content relative z-10 flex flex-col items-center justify-center px-16">
        <div className="w-full max-w-6xl flex flex-col items-center">
          <div className="flex w-full animate-in fade-in zoom-in duration-700 justify-center items-center">
            <FolderCarousel
              items={[
                {
                  id: 1,
                  content: (
                    <Folder
                      color="#5B21B6"
                      textColor="white"
                      text="Acompanhe sua jornada"
                      showIcons
                    />
                  ),
                },
                {
                  id: 2,
                  content: (
                    <Folder
                      color="#EFEFEF"
                      textColor="#553C84"
                      text="Entenda seu ritmo"
                      showIcons
                      purple
                    />
                  ),
                },
                {
                  id: 3,
                  content: (
                    <Folder
                      color="#C2410C"
                      textColor="white"
                      text="Desbrave seus padrões"
                      showIcons
                    />
                  ),
                },
              ]}
            />
          </div>

          <div className="flex flex-col items-center gap-10 w-full max-w-md">
            <BooksGoal />

            <div className="relative group">
              <Sparkles count={12}>
                <label
                  htmlFor="csv-upload"
                  className={`
                    relative z-10 flex items-center justify-center gap-3 bg-linear-to-r from-purple-600 to-indigo-600  text-white font-medium rounded-full w-full max-w-[90vw] sm:w-auto px-6 py-3 sm:px-10 sm:py-4  cursor-pointer shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 hover:-translate-y-1 transition-all duration-300 active:scale-95 ${isLoading ? "opacity-50 cursor-not-allowed" : ""}
                  `}
                >
                  <span className="text-base sm:text-lg philosopher-regular text-center leading-tight">
                    {isLoading ? "Processando dados..." : "Analisar CSV"}
                  </span>
                </label>
              </Sparkles>

              <input
                id="csv-upload"
                type="file"
                accept=".csv"
                className="hidden"
                onChange={handleFileUpload}
                disabled={isLoading}
              />
            </div>

            <DemoLink />
          </div>
        </div>
      </div>
    </section>
  );
}
