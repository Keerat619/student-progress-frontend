import React from 'react';

const Navbar = ({ user, onLogout }) => {
  return (
    <header className="navbar">
      <div className="logo">Student Progress</div>
      <div className="nav-right">
        {user && <span className="nav-user">Hi, {user.name}</span>}
        {user && (
          <button className="btn-outline" onClick={onLogout}>
            Logout
          </button>
        )}
      </div>
    </header>
  );
};

export default Navbar;
