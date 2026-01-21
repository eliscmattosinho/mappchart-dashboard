import Header from "../Header/Header";
import GoalInput from "./GoalInput";
import "./Hero.css";

export default function Hero() {
    return (
        <section className="hero relative min-h-screen">
            <Header />

            <div className="hero-content flex flex-col items-center gap-10 justify-center min-h-screen pt-16">
                <GoalInput />

                <button
                    type="button"
                    className="bg-[rgba(128,104,174,0.65)] backdrop-blur-xs text-white border-none rounded-full px-5 py-3 cursor-pointer hover:scale-110 duration-300 ease-in-out"
                >
                    Upload your .csv
                </button>
            </div>
        </section>
    );
}
