import React from 'react';

const navItems = [
  { label: 'Dashboard', icon: 'fas fa-th-large', isActive: false },
  { label: 'Employee', icon: 'fas fa-user-friends', isActive: true },
  { label: 'Calendar', icon: 'fas fa-calendar-alt', isActive: false },
  { label: 'Messages', icon: 'fas fa-comment-alt', isActive: false },
];

const Sidebar = () => {
  return (
    <nav
      className="bg-light border-end  pt-4"
      style={{ width: '250px', minHeight: '100vh' }}
      aria-label="Sidebar Navigation"
    >
      <ul className="nav flex-column gap-3 pe-4">
        {navItems.map(({ label, icon, isActive }) => (
          <li
            key={label}
            className={`nav-item d-flex align-items-center px-4 ${
              isActive
                ? 'bg-primary text-white rounded-end-pill px-4  py-2'
                : 'text-secondary small'
            }`}
          >
            <i className={`${icon} me-2`} aria-hidden="true"></i>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Sidebar;
