import { useState } from "react";

function Compare() {
  const [leftData] = useState(
    "Customers emphasized trust and transparency as major decision factors."
  );

  const [rightData] = useState(
    "Delivery delays and poor communication affected satisfaction levels."
  );

  return (
    <div className="compare-container">
      {/* Side-by-side Comparison */}
      <div className="compare-panels">
        <div className="compare-card">
          <h2>Segment A</h2>
          <p>{leftData}</p>
        </div>

        <div className="compare-card">
          <h2>Segment B</h2>
          <p>{rightData}</p>
        </div>
      </div>

      {/* Comparison Matrix */}
      <div className="compare-summary">
        <h2>Comparison Summary</h2>

        <div className="summary-grid">
          <div>
            <h4>Common Themes</h4>
            <ul>
              <li>Customer Experience</li>
              <li>Trust</li>
            </ul>
          </div>

          <div>
            <h4>Differences</h4>
            <ul>
              <li>Segment A: Positive tone</li>
              <li>Segment B: Delay concerns</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Compare;
