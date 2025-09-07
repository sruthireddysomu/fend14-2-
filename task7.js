import React, { useState } from 'react';
import ReactDOM from 'react-dom';

const ToggleButton = ({ isVisible, setIsVisible }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? '🙈 Hide Content' : '👀 Show Content'}
      </button>
    </div>
  );
};

const ContentDisplay = ({ isVisible }) => {
  return (
    <div>
      {isVisible ? (
        <p>This is the content you toggled on. 🎉</p>
      ) : (
        <p>Content is hidden. 🔒</p>
      )}
    </div>
  );
};

const App = () => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>🔄 Shared Toggle Example</h2>
      <ToggleButton isVisible={isVisible} setIsVisible={setIsVisible} />
      <ContentDisplay isVisible={isVisible} />
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
