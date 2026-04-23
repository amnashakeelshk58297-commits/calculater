"use client";

import { useState } from "react";

export default function Home() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    if (!weight || !height) return;

    const w = Number(weight);
    const h = Number(height) / 100; // cm to meters

    const result = w / (h * h);
    setBmi(result);

    if (result < 18.5) setStatus("Underweight");
    else if (result < 25) setStatus("Normal");
    else if (result < 30) setStatus("Overweight");
    else setStatus("Obese");
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>🧮 BMI Calculator</h1>

      <input
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <input
        placeholder="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <br />

      <button
        onClick={calculateBMI}
        style={{ padding: "10px", marginTop: "20px" }}
      >
        Calculate
      </button>

      {bmi && (
        <div style={{ marginTop: "20px" }}>
          <h2>BMI: {bmi.toFixed(2)}</h2>
          <h3>Status: {status}</h3>
        </div>
      )}
    </div>
  );
}