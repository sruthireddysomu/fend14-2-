import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';

const DataDisplay = ({ data }) => {
  return (
    <div>
      <h3>📦 Fetched Data:</h3>
      <ul>
        {data.map((item, index) => (
          <li key={index}>✅ {item}</li>
        ))}
      </ul>
    </div>
  );
};

const App = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    // Simulate data fetch with a timeout
    setTimeout(() => {
      setData(['Item A', 'Item B', 'Item C']);
      setLoading(false);
    }, 2000); // 2-second delay
  }, []);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>🔄 Loading Spinner Example</h2>
      {loading ? (
        <p>⏳ Loading...</p>
      ) : (
        <DataDisplay data={data} />
      )}
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
