import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import ImportData from "./pages/ImportData";
import Coding from "./pages/Coding";
import Compare from "./pages/Compare";
import Visualize from "./pages/Visualize";

import "./styles/global.css";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Navbar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/import" element={<ImportData />} />
            <Route path="/coding" element={<Coding />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/visualize" element={<Visualize />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
