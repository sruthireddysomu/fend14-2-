import React, { useState } from 'react';
import ReactDOM from 'react-dom';

const ErrorBox = () => {
  return (
    <div style={{
      backgroundColor: '#ffe6e6',
      color: '#b30000',
      padding: '10px',
      border: '1px solid #b30000',
      borderRadius: '5px',
      marginTop: '20px'
    }}>
      ⚠️ Error: Something went wrong. Please try again.
    </div>
  );
};

const App = () => {
  const [error, setError] = useState(false);

  const triggerError = () => setError(true);
  const clearError = () => setError(false);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>🚨 Error Message Example</h2>
      <button onClick={triggerError}>Trigger Error</button>
      <button onClick={clearError} style={{ marginLeft: '10px' }}>Clear Error</button>

      {error && <ErrorBox />}
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
