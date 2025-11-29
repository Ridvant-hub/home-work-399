import { useState } from 'react';

function StatefulCounter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setCount((prev) => prev - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <section>
      <h2>Stateful компонент: лічильник</h2>
      <p style={{ 
        fontSize: '1.3em', 
        fontWeight: '600',
        color: '#667eea',
        margin: '20px 0',
        padding: '16px',
        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
        borderRadius: '12px',
        border: '2px solid rgba(102, 126, 234, 0.2)'
      }}>
        Поточне значення: <span style={{ fontSize: '1.5em', color: '#764ba2' }}>{count}</span>
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        <button className="small" onClick={handleIncrement}>+1</button>
        <button className="small" onClick={handleDecrement}>-1</button>
        <button onClick={handleReset}>Скинути</button>
      </div>
    </section>
  );
}

export default StatefulCounter;
