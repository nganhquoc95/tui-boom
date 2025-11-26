import React, { useState } from 'react';
import './App.css';
import tuibom from './assets/tuibom.json';

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function pickEntry() {
  const entry = tuibom[getRandomInt(tuibom.length)];
  // pick a chars string from the entry (usually first element)
  const charsStr = Array.isArray(entry.chars) && entry.chars.length > 0 ? entry.chars[0] : '';
  return { entry, display: charsStr };
}

function App() {
  const [result, setResult] = useState(null);
  const [shaking, setShaking] = useState(false);

  function draw() {
    // visual shake then show result
    setShaking(true);
    setTimeout(() => {
      const picked = pickEntry();
      setResult(picked);
      setShaking(false);
    }, 700);
  }

  return (
    <div className="App">
      <main className="container">
        <h1 className="title">BỐC LỘC ĐẦU NĂM</h1>

        <button
          className={`draw-button ${shaking ? 'shaking' : ''}`}
          onClick={draw}
          aria-label="Bốc lộc đầu năm"
        >
          BỐC LỘC ĐẦU NĂM
        </button>

        <div className="stage">
          {result ? (
            <div className="result-card">
              <div className="big-char" key={result.display}>
                {result.display}
              </div>

              <div className="meta">
                <div className="meaning"><strong>Nghĩa:</strong> {result.entry.meaning}</div>
                <div className="advice"><strong>Lời khuyên:</strong> {result.entry.advice}</div>
              </div>

              <div className="actions">
                <button className="retry-button" onClick={draw}>Bốc lại</button>
              </div>
            </div>
          ) : (
            <div className="placeholder">Nhấn nút để bốc lộc</div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
