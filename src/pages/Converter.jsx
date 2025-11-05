import React, { useState } from "react";
import Layout1 from "../layouts/Layout2";
import "../Converter.css";

function Converter() {
  const unitOptions = {
    length: ["meter", "kilometer", "centimeter", "inch", "foot"],
    temperature: ["celsius", "fahrenheit", "kelvin"],
    weight: ["kilogram", "gram", "pound", "ounce"],
  };

  const [category, setCategory] = useState("length");
  const [fromUnit, setFromUnit] = useState("meter");
  const [toUnit, setToUnit] = useState("kilometer");
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState("");

  // 🧠 Conversion logic
  const convertValue = () => {
    let val = parseFloat(inputValue);
    if (isNaN(val)) {
      setResult("Enter a number");
      return;
    }

    let converted = val;

    // LENGTH conversions
    if (category === "length") {
      const lengthUnits = {
        meter: 1,
        kilometer: 1000,
        centimeter: 0.01,
        inch: 0.0254,
        foot: 0.3048,
      };
      converted = val * (lengthUnits[fromUnit] / lengthUnits[toUnit]);
    }

    // TEMPERATURE conversions
    else if (category === "temperature") {
      if (fromUnit === "celsius") {
        if (toUnit === "fahrenheit") converted = (val * 9) / 5 + 32;
        else if (toUnit === "kelvin") converted = val + 273.15;
      } else if (fromUnit === "fahrenheit") {
        if (toUnit === "celsius") converted = ((val - 32) * 5) / 9;
        else if (toUnit === "kelvin") converted = ((val - 32) * 5) / 9 + 273.15;
      } else if (fromUnit === "kelvin") {
        if (toUnit === "celsius") converted = val - 273.15;
        else if (toUnit === "fahrenheit") converted = ((val - 273.15) * 9) / 5 + 32;
      }
    }

    // WEIGHT conversions
    else if (category === "weight") {
      const weightUnits = {
        kilogram: 1,
        gram: 0.001,
        pound: 0.453592,
        ounce: 0.0283495,
      };
      converted = val * (weightUnits[fromUnit] / weightUnits[toUnit]);
    }

    setResult(converted.toFixed(4));
  };

  // 🔁 Swap From and To
  const swapUnits = () => {
    const temp = fromUnit;
    setFromUnit(toUnit);
    setToUnit(temp);
    setResult("");
  };

  return (
    <Layout1>
      <div className="converter-container">
        <h2 className="title">🔁 Smart Unit Converter</h2>

        <div className="converter-box">
          {/* Category Selector */}
          <div className="form-group">
            <label>Category:</label>
            <select
              value={category}
              onChange={(e) => {
                const newCategory = e.target.value;
                setCategory(newCategory);
                setFromUnit(unitOptions[newCategory][0]);
                setToUnit(unitOptions[newCategory][1]);
                setResult("");
              }}
            >
              <option value="length">Length</option>
              <option value="temperature">Temperature</option>
              <option value="weight">Weight</option>
            </select>
          </div>

          {/* From Unit */}
          <div className="form-group">
            <label>From:</label>
            <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
              {unitOptions[category].map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </div>

          {/* Swap Button */}
          <div className="swap-container">
            <button className="swap-btn" onClick={swapUnits}>↔️ ↔️ ↔️</button>
          </div>

          {/* To Unit */}
          <div className="form-group">
            <label>To:</label>
            <select value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
              {unitOptions[category].map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </div>

          {/* Input */}
          <div className="form-group">
            <label>Value:</label>
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter value"
            />
          </div>

          {/* Convert button */}
          <button className="convert-btn" onClick={convertValue}>
            Convert
          </button>

          {/* Result */}
          {result && (
            <div className="result-box">
              <h3>
                Result: {result} {toUnit}
              </h3>
            </div>
          )}
        </div>
      </div>
    </Layout1>
  );
}

export default Converter;
