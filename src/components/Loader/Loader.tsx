import "./Loader.scss";
import Paw from "@detail/paw.svg";
import StateProcess from "./StateProcess/StateProcess";
import { useData } from "@hooks/useData";

const PAW_PRINTS = Array.from({ length: 6 });

export default function LoaderPaw() {
    const { steps } = useData();

    return (
        <div className="loader-container fixed inset-0 w-screen h-screen flex justify-center items-center text-white overflow-hidden">
            <div className="cat-track-overlay">
                {PAW_PRINTS.map((_, i) => (
                    <img
                        key={i}
                        src={Paw}
                        className={`paw-print step-${i}`}
                        alt="cat paw"
                    />
                ))}
            </div>

            <StateProcess steps={steps} variant="runtime" />
        </div>
    );
}
