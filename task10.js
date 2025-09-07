import React from 'react';
import ReactDOM from 'react-dom';

const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) return '🌞 Good Morning';
  if (hour < 18) return '🌤️ Good Afternoon';
  return '🌙 Good Evening';
};

const App = () => {
  const greeting = getGreeting();

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>{greeting}</h2>
      <p>Hope you're having a great day, Sruthi!</p>
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
