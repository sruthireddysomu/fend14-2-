import React, { useState } from 'react';
import ReactDOM from 'react-dom';

const CheckboxControl = ({ isChecked, setIsChecked }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <label>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={(e) => setIsChecked(e.target.checked)}
        />
        Enable Button
      </label>
    </div>
  );
};

const ButtonComponent = ({ isEnabled }) => {
  return (
    <button disabled={!isEnabled}>
      {isEnabled ? '✅ Button Enabled' : '🚫 Button Disabled'}
    </button>
  );
};

const App = () => {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>🔘 Checkbox Controls Button</h2>
      <CheckboxControl isChecked={isChecked} setIsChecked={setIsChecked} />
      <ButtonComponent isEnabled={isChecked} />
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
