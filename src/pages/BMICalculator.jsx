import React, { useState } from "react";
import Layout1 from "../layouts/Layout1";
import "../BMICalculator.css";

function BMICalculator() {
  // ✨ CHANGES: Added separate state for feet and inches
  const [feet, setFeet] = useState("");
  const [inches, setInches] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    // ✨ CHANGES: Convert feet+inches to cm
    const hCm = (parseFloat(feet) * 12 + parseFloat(inches)) * 2.54;
    const w = parseFloat(weight);

    if (isNaN(hCm) || isNaN(w) || hCm <= 0 || w <= 0) {
      setBmi(null);
      setStatus("Please enter valid numbers");
      return;
    }

    const hM = hCm / 100; // cm → meters
    const bmiValue = (w / (hM * hM)).toFixed(1);
    setBmi(bmiValue);

    if (bmiValue < 18.5) setStatus("Underweight 😕");
    else if (bmiValue < 25) setStatus("Normal ✅");
    else if (bmiValue < 30) setStatus("Overweight ⚠️");
    else setStatus("Obese 🚨");
  };

  const reset = () => {
    setFeet("");
    setInches("");
    setWeight("");
    setBmi(null);
    setStatus("");
  };

  return (
    <Layout1>
      <div className="bmi-container">
        <h2 className="title">⚖️ BMI Calculator</h2>

        <div className="bmi-box">
          {/* ✨ CHANGES: Height input split into feet + inches */}
          <div className="form-group">
            <label>Height:</label>
            <div className="height-inputs">
              <input
                type="number"
                value={feet}
                onChange={(e) => setFeet(e.target.value)}
                placeholder="Feet"
              />
              <input
                type="number"
                value={inches}
                onChange={(e) => setInches(e.target.value)}
                placeholder="Inches"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Weight (kg):</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="Enter weight"
            />
          </div>

          <button className="calc-btn" onClick={calculateBMI}>
            Calculate BMI
          </button>

          <button className="reset-btn" onClick={reset}>
            Reset
          </button>

          {bmi && (
            <div
              className={`result-box ${
                status.includes("Underweight")
                  ? "under"
                  : status.includes("Normal")
                  ? "normal"
                  : status.includes("Overweight")
                  ? "over"
                  : "obese"
              }`}
            >
              <h3>Your BMI: {bmi}</h3>
              <p>{status}</p>
            </div>
          )}
        </div>
      </div>
    </Layout1>
  );
}

export default BMICalculator;
