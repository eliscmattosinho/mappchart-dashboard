import "./App.css";

import { DataProvider } from "@contexts/DataProvider";
import Hero from "@sections/Hero/Hero";
import Dashboard from "@sections/Dashboard/Dashboard";
import About from "@sections/About/About";

function App() {
  return (
    <DataProvider>
      <Hero />
      <Dashboard />
      <About />
    </DataProvider>
  );
}

export default App;
