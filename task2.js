import React, { useState } from 'react';
import ReactDOM from 'react-dom';

const InputComponent = ({ text, setText }) => {
  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
      />
    </div>
  );
};

const DisplayComponent = ({ text }) => {
  return <h3>Mirrored Text: {text}</h3>;
};

const App = () => {
  const [text, setText] = useState('');

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>🔄 Input Mirroring Example</h2>
      <InputComponent text={text} setText={setText} />
      <DisplayComponent text={text} />
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
