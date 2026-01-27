import Header from "../Header/Header";
import GoalInput from "./GoalInput";
import Folder from "../Folder/Folder";
import "./Hero.css";

export default function Hero() {
    return (
        <section className="hero relative min-h-screen">
            <Header />

            <div className="hero-content flex flex-col items-center gap-10 justify-center min-h-screen pt-16">
                <div className="folder-container folder-carrousel">
                    <Folder
                        color="#6a4c9c"
                        textColor="white"
                        text="Acompanhe sua jornada"
                        showIcons={true}
                     />
                    <Folder
                        color="#ECE4FF"
                        textColor="#553C84"
                        text="Entenda seu ritmo"
                        showIcons={true}
                        purple={true} />
                    <Folder
                        color="#B9532F"
                        textColor="white"
                        text="Desbrave seus padrões"
                        showIcons={true}
                     />
                </div>

                <GoalInput />

                <button
                    type="button"
                    className="bg-[rgba(128,104,174,0.65)] backdrop-blur-xs text-white border-none rounded-full px-5 py-3 cursor-pointer hover:scale-110 hover:shadow-xl duration-300 ease-in-out"
                >
                    Upload your .csv
                </button>
            </div>
        </section>
    );
}
