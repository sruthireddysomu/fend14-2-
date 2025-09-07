import React, { useState } from 'react';
import ReactDOM from 'react-dom';

const App = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>🔘 Show/Hide Example</h2>
      <button onClick={toggleVisibility}>
        {isVisible ? '🙈 Hide Paragraph' : '👀 Show Paragraph'}
      </button>

      {isVisible && (
        <p style={{ marginTop: '20px' }}>
          This is the paragraph you toggled. It's now visible! 🎉
        </p>
      )}
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
