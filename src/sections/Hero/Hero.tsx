import Header from "@sections/Header/Header";
import BooksGoal from "./BooksGoal/BooksGoal";
import Folder from "@components/Folder/Folder";
import FolderCarousel from "./FolderCarousel/FolderCarousel";
import Loader from "@components/Loader/Loader";
import "./Hero.css";

import { Sparkles } from "@components/Sparkles/Sparkles";
import { useData } from "@hooks/useData";

export default function Hero() {
  const { handleFileUpload, isLoading } = useData();

  return (
    <section className="hero relative">
      {isLoading && <Loader />}

      <Header />

      <div className="hero-content flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-12">
          <FolderCarousel
            items={[
              {
                id: 1,
                content: (
                  <Folder
                    color="#6a4c9c"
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
                    color="#ECE4FF"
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
                    color="#B9532F"
                    textColor="white"
                    text="Desbrave seus padrões"
                    showIcons
                  />
                ),
              },
            ]}
          />

          <BooksGoal />

          <div className="btn-upload">
            <Sparkles count={10}>
              <label
                htmlFor="csv-upload"
                className={`inline-block bg-[rgba(128,104,174,0.65)] backdrop-blur-xs text-white rounded-full px-5 py-3 cursor-pointer hover:scale-110 hover:shadow-xl transition-transform duration-300 ease-in-out ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {isLoading ? "Processando..." : "Carregue seu .csv"}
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
        </div>
      </div>
    </section>
  );
}
