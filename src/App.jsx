import { useState } from "react";
import "./App.css";
import Welcome from "./Welcome";

function App() {
  const [name, setName] = useState("");

  return (
    <div className="dashboard">
      <h1>🎓 Student Dashboard</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      {/* Conditional rendering */}
      {name ? <Welcome name={name} /> : <p>Please enter your name above.</p>}
    </div>
  );
}

export default App;
