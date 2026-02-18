import Maboo from "/maboo.png";
import "./Dashboard.css";

import FolderTabs from "@components/Folder/FolderTabs/FolderTabs";

import WeekContent from "@/sections/Dashboard/Period/WeekContent";
import MonthContent from "@/sections/Dashboard/Period/MonthContent";
import YearContent from "@/sections/Dashboard/Period/YearContent";

export default function Dashboard() {
  return (
    <section className="flex flex-col items-center justify-center bg-[linear-gradient(180deg,#432F69_0%,#2E204C_100%)] py-5">

      {/* Header */}
      <div className="w-full flex items-center justify-center text-center gap-2 py-10">
        <figure className="flex justify-center items-center">
          <img src={Maboo} alt="Nome da marca: MappChart" width={30} />
        </figure>

        <p className="dashboard-title philosopher-regular text-white">
          MappChart — Dashboard
        </p>
      </div>

      {/* Folder com Tabs */}
      <div className="dashboard-container py-5">
        <FolderTabs
          folderProps={{
            width: "90vw",
            height: "auto",
          }}
          tabs={[
            {
              id: "week",
              label: "Semana",
              color: "#553C84",
              textColor: "#ECE4FF",
              content: <WeekContent />,
            },
            {
              id: "month",
              label: "Mês",
              color: "#ECE4FF",
              textColor: "#553C84",
              content: <MonthContent />,
            },
            {
              id: "year",
              label: "Ano",
              color: "#B9532F",
              textColor: "#ECE4FF",
              content: <YearContent />,
            },
          ]}
          defaultActive="week"
        />
      </div>
    </section>
  );
}
