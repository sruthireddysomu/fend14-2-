import React, { useState } from 'react';
import ReactDOM from 'react-dom';

const AuthButton = ({ isLoggedIn, toggleLogin }) => {
  return (
    <button onClick={toggleLogin}>
      {isLoggedIn ? '🚪 Logout' : '🔑 Login'}
    </button>
  );
};

const StatusMessage = ({ isLoggedIn }) => {
  return (
    <p style={{ marginTop: '20px' }}>
      {isLoggedIn ? '✅ You are logged in.' : '❌ You are logged out.'}
    </p>
  );
};

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleLogin = () => setIsLoggedIn(!isLoggedIn);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>🔄 Login/Logout Toggle</h2>
      <AuthButton isLoggedIn={isLoggedIn} toggleLogin={toggleLogin} />
      <StatusMessage isLoggedIn={isLoggedIn} />
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
