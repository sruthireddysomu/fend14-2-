import React, { useState } from 'react';
import ReactDOM from 'react-dom';

const App = () => {
  const [count, setCount] = useState(0);

  const isEven = count % 2 === 0;

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>🔄 Even/Odd Counter</h2>
      <p>Count: {count}</p>
      <p>{isEven ? '✅ Even Number' : '🌀 Odd Number'}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
