import { useState } from "react";

function Coding() {
  const [codes, setCodes] = useState([
    { name: "Trust", color: "#2563eb" },
    { name: "Satisfaction", color: "#16a34a" },
    { name: "Delay", color: "#dc2626" },
  ]);

  const [newCode, setNewCode] = useState("");

  const addCode = () => {
    if (!newCode.trim()) return;

    const randomColor =
      "#" + Math.floor(Math.random() * 16777215).toString(16);

    setCodes([...codes, { name: newCode, color: randomColor }]);
    setNewCode("");
  };

  return (
    <div className="coding-container">
      {/* Left Panel - Raw Text */}
      <div className="text-panel">
        <h2>Raw Interview Text</h2>
        <div className="text-content">
          <p>
            The customer mentioned that trust plays a major role in
            their purchasing decisions. However, they also expressed
            dissatisfaction regarding delivery delays.
          </p>
          <p>
            Overall satisfaction increases when communication is clear
            and transparent.
          </p>
        </div>
      </div>

      {/* Right Panel - Code Management */}
      <div className="code-panel">
        <h2>Codes</h2>

        <div className="add-code">
          <input
            type="text"
            placeholder="Add new code..."
            value={newCode}
            onChange={(e) => setNewCode(e.target.value)}
          />
          <button onClick={addCode}>Add</button>
        </div>

        <div className="code-list">
          {codes.map((code, index) => (
            <div
              key={index}
              className="code-tag"
              style={{ backgroundColor: code.color }}
            >
              {code.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Coding;
