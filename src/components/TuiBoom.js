import React from 'react';

const TuiBoom = ({ entry, display, onRetry }) => {
    return (
        <div className="result-card">
            <div className="big-char" key={display}>
                {display}
            </div>

            <div className="meta">
                <div className="meaning"><strong>Nghĩa:</strong> {entry.meaning}</div>
                <div className="advice"><strong>Lời khuyên:</strong> {entry.advice}</div>
            </div>

            <div className="actions">
                <button className="retry-button" onClick={onRetry}>Làm lại</button>
            </div>
        </div>
    );
};

export default TuiBoom;