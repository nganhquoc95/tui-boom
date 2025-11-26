import React, { useState } from 'react';
import getRandomInt from './utils/get-random-int';
import TuiBoom from './components/TuiBoom';
import './App.css';
import tuibomData from './assets/tuibom.json';


function pickEntry() {
  const entry = tuibomData[getRandomInt(tuibomData.length)];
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
        <h1 className="title">BỐC TÚI MÙ</h1>

        <button
          className={`draw-button ${shaking ? 'shaking' : ''}`}
          onClick={draw}
          aria-label="Xin lộc"
        >
          Xin lộc
        </button>

        <div className="stage">
          {result ? (
            <TuiBoom entry={result.entry} display={result.display} onRetry={draw} />
          ) : (
            <div className="placeholder">Nhấn nút để bốc túi mù</div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
