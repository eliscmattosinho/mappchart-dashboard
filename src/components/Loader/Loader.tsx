import "./Loader.scss";
import Paw from "@detail/paw.svg";
import StateProcess from "./StateProcess/StateProcess";

const STEPS = Array.from({ length: 6 });

export default function LoaderPaw() {
    return (
        <div className="loader-container fixed inset-0 w-screen h-screen flex justify-center items-center text-white overflow-hidden">
            <div className="cat-track-overlay">
                {STEPS.map((_, i) => (
                    <img
                        key={i}
                        src={Paw}
                        className={`paw-print step-${i}`}
                        alt="cat paw"
                    />
                ))}
            </div>

            <StateProcess variant="runtime" />
        </div>
    );
}
