import React from 'react';
import "./header.css"

const Header = () => (
  <header className="header">
  <div className="brand-box">
    RS-TECH
  </div>

  <div className="actions">
    <button className="icon-btn" aria-label="Settings">
      <i className="fas fa-cog"></i>
    </button>
    <button className="icon-btn" aria-label="Notifications">
      <i className="fas fa-bell"></i>
    </button>
    <img
      src="https://storage.googleapis.com/a1aa/image/ed5c2077-88b8-409c-0482-54ffd84d59e9.jpg"
      alt="User profile"
      className="avatar"
    />
  </div>
</header>
);

export default Header;
