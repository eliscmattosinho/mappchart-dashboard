import "./App.css";

import { DataProvider } from "@contexts/DataProvider";
import Hero from "@sections/Hero/Hero";
import Dashboard from "@sections/Dashboard/Dashboard";
import About from "@sections/About/About";
import Loader from "@components/Loader/Loader";
import { useData } from "@hooks/useData";

function AppContent() {
  const { isLoading } = useData();

  return (
    <main className="relative">
      {isLoading && <Loader />}
      <Hero />
      <Dashboard />
      <About />
    </main>
  );
}

export default function App() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}
