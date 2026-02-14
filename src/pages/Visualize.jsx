import { Share2, Flame, BarChart3 } from "lucide-react";
import { useState } from "react";
import "../styles/global.css";

function Visualize() {
  const [activeTab, setActiveTab] = useState("network");

  return (
    <div className="page-container">
      <h1 className="page-title">Visualize</h1>

      {/* Tabs */}
      <div className="visualize-tabs">
        <button
          className={activeTab === "network" ? "tab active" : "tab"}
          onClick={() => setActiveTab("network")}
        >
          <Share2 size={18} />
          Network
        </button>

        <button
          className={activeTab === "heatmap" ? "tab active" : "tab"}
          onClick={() => setActiveTab("heatmap")}
        >
          <Flame size={18} />
          Heat Map
        </button>

        <button
          className={activeTab === "charts" ? "tab active" : "tab"}
          onClick={() => setActiveTab("charts")}
        >
          <BarChart3 size={18} />
          Charts
        </button>
      </div>

      <div className="chart-card">
        <div className="chart-wrapper">
          {activeTab === "network" && <p>Network View</p>}
          {activeTab === "heatmap" && <p>Heat Map View</p>}
          {activeTab === "charts" && <p>Charts View</p>}
        </div>
      </div>
    </div>
  );
}

export default Visualize;
