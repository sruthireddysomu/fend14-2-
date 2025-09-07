import React, { useState } from 'react';
import ReactDOM from 'react-dom';

const NameInput = ({ name, setName }) => {
  return (
    <div style={{ marginBottom: '10px' }}>
      <label>
        Name:
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          style={{ marginLeft: '10px' }}
        />
      </label>
    </div>
  );
};

const EmailInput = ({ email, setEmail }) => {
  return (
    <div style={{ marginBottom: '10px' }}>
      <label>
        Email:
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          style={{ marginLeft: '10px' }}
        />
      </label>
    </div>
  );
};

const FormContainer = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Submitted:\nName: ${name}\nEmail: ${email}`);
  };

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>📝 User Form</h2>
      <NameInput name={name} setName={setName} />
      <EmailInput email={email} setEmail={setEmail} />
      <button type="submit">Submit</button>
    </form>
  );
};

ReactDOM.render(<FormContainer />, document.getElementById('root'));
