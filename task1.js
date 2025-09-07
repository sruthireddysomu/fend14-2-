import React, { useState } from 'react';
import ReactDOM from 'react-dom';

const CounterDisplay = ({ count }) => {
  return <h3>Current Count: {count}</h3>;
};

const CounterControls = ({ count, setCount }) => {
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>➕ Increment</button>
      <button onClick={() => setCount(count - 1)}>➖ Decrement</button>
    </div>
  );
};

const App = () => {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>🔁 Shared Counter Example</h2>
      <CounterDisplay count={count} />
      <CounterControls count={count} setCount={setCount} />
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
