import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DeleteConfirmationModal from '../DeleteConfirmationModal';
const EmployeeDashboard = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/employees');
      const data = await res.json();
      setEmployees(data);
    } catch (error) {
      console.error('Failed to fetch employees:', error);
    }
  };

  const handleDeleteConfirmed = async () => {
    try {
      await fetch(`http://localhost:5000/api/employees/${employeeToDelete}`, {
        method: 'DELETE',
      });
      setShowModal(false);
      setEmployeeToDelete(null);
      fetchEmployees();
    } catch (error) {
      console.error('Failed to delete employee:', error);
    }
  };

  const handleView = (id) => navigate(`/view-employee/${id}`);
  const handleEdit = (id) => navigate(`/edit-employee/${id}`);
  const confirmDelete = (id) => {
    setEmployeeToDelete(id);
    setShowModal(true);
  };

  const filteredEmployees = employees
    .filter((emp) =>
      Object.values(emp).some((val) =>
        String(val).toLowerCase().includes(searchTerm.toLowerCase())
      )
    )
    .sort((a, b) => parseInt(a.employeeId) - parseInt(b.employeeId));

  const tableHeaders = [
    'Employee Name', 'Employee ID', 'Department', 'Designation',
    'Project', 'Type', 'Status', 'Action'
  ];

  return (
    <main className="container py-4 flex-grow-1 overflow-auto">
      {/* Top Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center mb-4 gap-3">
        <h1 className="h4 fw-bold text-dark">Employee</h1>
        <div className="d-flex gap-3">
          <div className="position-relative">
            <input
              type="search"
              className="form-control ps-5"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <i className="fas fa-search position-absolute top-50 start-0 translate-middle-y ps-3 text-secondary"></i>
          </div>
          <button
            onClick={() => navigate('/add-employee')}
            className="btn btn-primary d-flex align-items-center gap-2"
          >
            <i className="fas fa-plus"></i> Add New Employee
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="table-responsive border rounded">
        <table className="table align-middle mb-0">
          <thead className="text-secondary text-xs">
            <tr>
              {tableHeaders.map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-4">
                  No employees found.
                </td>
              </tr>
            ) : (
              filteredEmployees.map((emp) => (
                <tr key={emp.id} className="text-xs text-dark">
                  <td className="d-flex align-items-center gap-2">
                    <img
                      src={
                        emp.image
                          ? `http://localhost:5000/uploads/${emp.image}`
                          : 'https://via.placeholder.com/32?text=?'
                      }
                      alt={emp.name}
                      className="rounded-circle"
                      width="32"
                      height="32"
                      style={{ objectFit: 'cover' }}
                    />
                    {emp.name}
                  </td>
                  <td>{emp.employeeId}</td>
                  <td>{emp.department}</td>
                  <td>{emp.designation}</td>
                  <td>{emp.project}</td>
                  <td>{emp.type}</td>
                  <td>{emp.status}</td>
                  <td>
                    <div className="d-flex gap-3 align-items-center">
                      <i className="fa-regular fa-eye" onClick={() => handleView(emp.id)}></i>
                      <i className="fas fa-pen cursor-pointer" onClick={() => handleEdit(emp.id)}></i>
                      <i className="fas fa-trash cursor-pointer text-danger" onClick={() => confirmDelete(emp.id)}></i>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <DeleteConfirmationModal
        show={showModal}
        onCancel={() => setShowModal(false)}
        onConfirm={handleDeleteConfirmed}
      />
    </main>
  );
};

export default EmployeeDashboard;

<i class="fa-regular fa-pen"></i>
