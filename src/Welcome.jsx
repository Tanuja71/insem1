import React from "react";
import "./Welcome.css";

function Welcome({ name }) {
  return (
    <div className="welcome-box">
      <h2>Welcome, {name}!</h2>
      <p>We're glad to have you on your personalized dashboard.</p>
    </div>
  );
}

export default Welcome;
