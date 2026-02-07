import Header from "@sections/Header/Header";
import GoalInput from "./GoalInput";
import Folder from "@components/Folder/Folder";
import FolderCarousel from "./FolderCarousel";
import "./Hero.css";

export default function Hero() {
    return (
        <section className="hero relative">
            <Header />

            <div className="hero-content flex items-center justify-center min-h-screen">
                <div className="flex flex-col items-center gap-8">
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

                    <GoalInput />

                    <div className="btn-upload">
                        <label
                            htmlFor="csv-upload"
                            className="inline-block bg-[rgba(128,104,174,0.65)] backdrop-blur-xs text-white rounded-full px-5 py-3 cursor-pointer hover:scale-110 hover:shadow-xl transition-transform duration-300 ease-in-out"
                        >
                            Carregue seu .csv
                        </label>
                        <input
                            id="csv-upload"
                            type="file"
                            accept=".csv"
                            className="hidden"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
