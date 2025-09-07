import React from 'react';
import ReactDOM from 'react-dom';

const AdminDashboard = () => {
  return (
    <div>
      <h3>🛠️ Admin Dashboard</h3>
      <p>Welcome, Admin! You have full access to manage users, settings, and reports.</p>
    </div>
  );
};

const UserDashboard = () => {
  return (
    <div>
      <h3>👤 User Dashboard</h3>
      <p>Welcome, User! You can view your profile and access basic features.</p>
    </div>
  );
};

const App = () => {
  const role = 'admin'; // Change to 'user' to test User Dashboard

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>🔐 Role-Based View</h2>
      {role === 'admin' ? <AdminDashboard /> : <UserDashboard />}
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
