import React, { useEffect, useState } from 'react';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('spr_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData, token) => {
    localStorage.setItem('spr_token', token);
    localStorage.setItem('spr_user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('spr_token');
    localStorage.removeItem('spr_user');
    setUser(null);
  };

  return (
    <div className="app-root">
      <Navbar user={user} onLogout={handleLogout} />
      <main className="app-main">
        {!user ? <LoginPage onLogin={handleLogin} /> : <Dashboard user={user} />}
      </main>
    </div>
  );
}

export default App;
