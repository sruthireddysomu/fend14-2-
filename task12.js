import React from 'react';
import ReactDOM from 'react-dom';

const ItemList = ({ items }) => {
  return (
    <div style={{ marginTop: '20px' }}>
      {items.length === 0 ? (
        <p>🚫 No items available.</p>
      ) : (
        <ul>
          {items.map((item, index) => (
            <li key={index}>✅ {item}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

const App = () => {
  const items = ['Apples', 'Bananas', 'Oranges']; // Try changing to [] to test empty state

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>📦 Item List</h2>
      <ItemList items={items} />
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
