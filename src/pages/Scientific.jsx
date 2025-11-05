import React, { useState } from "react";
import Layout1 from "../layouts/Layout2";
import "../Scientific.css"; // ✅ make sure to import this CSS

function Scientific() {
  const [value, setValue] = useState('');

  // Convert user expression into valid JS
  const sanitizeValue = (val) => {
    let sanitized = val
      .replace(/÷/g, '/')
      .replace(/×/g, '*')
      .replace(/\^/g, '**')
      .replace(/π/g, 'Math.PI')
      .replace(/√\(/g, 'Math.sqrt(')
      .replace(/log\(/g, 'Math.log10(')
      .replace(/ln\(/g, 'Math.log(');

    // Convert sin, cos, tan to degree-based radians
    sanitized = sanitized
      .replace(/sin\(/g, '(Math.sin(Math.PI/180*')
      .replace(/cos\(/g, '(Math.cos(Math.PI/180*')
      .replace(/tan\(/g, '(Math.tan(Math.PI/180*');

    return sanitized;
  };

  const calculate = () => {
    try {
      let sanitized = sanitizeValue(value);

      // auto-close unbalanced parentheses
      const openCount = (sanitized.match(/\(/g) || []).length;
      const closeCount = (sanitized.match(/\)/g) || []).length;
      sanitized += ')'.repeat(openCount - closeCount);

      const result = new Function('return ' + sanitized)();
      setValue(result.toString());
    } catch {
      setValue('Error');
    }
  };

  const addFunction = (fn) => setValue(value + fn + '(');

  return (
    <Layout1>
      <div className="sci-calculator">
        <div className="display">
          <input type="text" value={value} readOnly />
        </div>

        <div className="sci-buttons">
          {/* Scientific buttons */}
          <button onClick={() => addFunction('sin')}>sin</button>
          <button onClick={() => addFunction('cos')}>cos</button>
          <button onClick={() => addFunction('tan')}>tan</button>
          <button onClick={() => addFunction('log')}>log</button>
          <button onClick={() => addFunction('ln')}>ln</button>
          <button onClick={() => addFunction('√')}>√</button>
          <button onClick={() => setValue(value + 'π')}>π</button>
          <button onClick={() => setValue(value + '^')}>^</button>

          {/* Basic controls */}
          <button onClick={() => setValue('')}>ON/AC</button>
          <button onClick={() => setValue(value.slice(0, -1))}>DEL</button>
          <button onClick={() => setValue(value + '(')}>(</button>
          <button onClick={() => setValue(value + ')')}>)</button>

          {/* Numbers & operators */}
          {['7','8','9','÷','4','5','6','×','1','2','3','+','0','00','.','-'].map((item, idx) => (
            <button key={idx} onClick={() => setValue(value + item)}>
              {item}
            </button>
          ))}

          <button className="equal" onClick={calculate}>=</button>
        </div>
      </div>
    </Layout1>
  );
}

export default Scientific;
