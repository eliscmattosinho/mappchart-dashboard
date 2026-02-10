import Maboo from "/maboo.png";

import "./Dashboard.css";

import Folder from "@components/Folder/Folder";
import Hourglass from "@/components/Hourglass/Hourglass";

export default function Dashboard() {
    return (
        <section className="flex flex-col items-center justify-center bg-[linear-gradient(180deg,#432F69_0%,#2E204C_100%)] py-5">
            <div className="flex items-center justify-center text-center gap-1 py-10">
                <figure className="flex justify-center items-center">
                    <img src={Maboo} alt="Nome da marca: MappChart" width={30}></img>
                </figure>
                <p className="text-4xl philosopher-regular text-white">
                    MappChart — Dashboard
                </p>
            </div>

            {/* Por quue fui inventar aquele design hein, abinha chata */}

            <div className="dashboard-container">
                <Folder color="white" textColor="black" width="90vw" height="auto" earText="Semana">
                    <div className="flex flex-col w-full items-center justify-center gap-10">
                        <div className="charts-group flex flex-col w-full items-center justify-center">
                            <Hourglass size={220} />
                            <Hourglass size={220} />
                            <Hourglass size={220} />
                        </div>
                        <div className="charts-group flex flex-col w-full items-center justify-center gap-10">
                            <Hourglass size={220} />
                            <Hourglass size={220} />
                            <Hourglass size={220} />
                        </div>
                        <div className="charts-group flex flex-col w-full items-center justify-center gap-10">
                            <Hourglass size={220} />
                            <Hourglass size={220} />
                            <Hourglass size={220} />
                        </div>
                    </div>
                </Folder>
            </div>
        </section>
    );
}
