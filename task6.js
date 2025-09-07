import React, { useState } from 'react';
import ReactDOM from 'react-dom';

const MessageInput = ({ message, setMessage }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <label>
        Enter Message:
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type something..."
          style={{ marginLeft: '10px' }}
        />
      </label>
    </div>
  );
};

const MessageDisplay = ({ message }) => {
  return (
    <div>
      <h3>📢 Displayed Message:</h3>
      <p>{message || 'No message yet.'}</p>
    </div>
  );
};

const App = () => {
  const [message, setMessage] = useState('');

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>🔄 Sibling Communication Example</h2>
      <MessageInput message={message} setMessage={setMessage} />
      <MessageDisplay message={message} />
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
