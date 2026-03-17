import { useEffect } from "react";
import "./Loader.scss";
import Paw from "@detail/paw.svg";
import StateProcess from "./StateProcess/StateProcess";
import { useData } from "@hooks/useData";

const PAW_PRINTS = Array.from({ length: 6 });

export default function LoaderPaw() {
    const { steps } = useData();

    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "unset";
        };
    }, []);

    return (
        <div className="loader-container">
            <div className="cat-track-overlay">
                {PAW_PRINTS.map((_, i) => (
                    <img
                        key={i}
                        src={Paw}
                        className={`paw-print step-${i}`}
                        alt="decorativo"
                    />
                ))}
            </div>

            <StateProcess steps={steps} variant="runtime" />
        </div>
    );
}
