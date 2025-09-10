// src/AppRoutes.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from '../Header/Header';
import Sidebar from '../Sidebar/Sidebar';
import "./AppRouter.css"
import AddEmployee from '../Pages/AddEmployee';
import EmployeeDashboard from '../Pages/EmployeeDashboard';
import ViewEmployeeDetails from '../Pages/ViewEmployeeDetails';
import EditEmployee from '../Pages/EditEmployee';

const AppRoutes = () => {
  return (
    <div className="app-layout">
      {/* Top Header */}
      <Header />

      <div className="app-body">
        {/* Sidebar Navigation */}
        <Sidebar />

        {/* Main Content / Page Routing */}
        <div className="app-content">
          <Routes>
            <Route path="/" element={<EmployeeDashboard />} />
            <Route path="/add-employee" element={<AddEmployee />} />
            <Route path="/view-employee/:id" element={<ViewEmployeeDetails />} />
            <Route path="/edit-employee/:id" element={<EditEmployee />} />
          </Routes>
        </div>
      </div>
    </div>

  );
};

export default AppRoutes;
