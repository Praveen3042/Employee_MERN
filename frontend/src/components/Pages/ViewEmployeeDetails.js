import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';


const ViewEmployeeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/employees/${id}`);
        const data = await res.json();
        setEmployee(data);
      } catch (error) {
        console.error('Error fetching employee:', error);
      }
    };

    fetchEmployee();
  }, [id]);

  if (!employee) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  const detailFields = [
    { label: 'Name', value: employee.name },
    { label: 'Employee ID', value: employee.employeeId },
    { label: 'Department', value: employee.department },
    { label: 'Designation', value: employee.designation },
    { label: 'Project', value: employee.project },
    { label: 'Type', value: employee.type },
    { label: 'Status', value: employee.status },
  ];

  const renderDetailItem = ({ label, value }) => (
    <div key={label} className="col-md-6">
      <p className="text-muted mb-1">{label}</p>
      <p className="mb-0">{value || 'N/A'}</p>
      <hr className="mt-3" />
    </div>
  );

  return (
    <main className="container py-4 flex-grow-1 overflow-auto">
      {/* Header */}
      <div className="d-flex align-items-center gap-3 mb-4 fs-3">
        <i class="fa-solid fa-chevron-left"
          style={{ cursor: 'pointer' }}
          onClick={() => navigate(-1)}
        ></i>
        <h1 className="h5 fw-semibold mb-0 fs-3">View Employee Details</h1>
      </div>

      {/* Navigation */}
      <div className="bg-white mb-4 border-bottom fw-semibold">
        <div className="d-inline-flex align-items-center gap-2 border-bottom border-primary pb-1 text-primary fw-semibold">
          <i className="fas fa-user"></i>
          <span>Personal Information</span>
        </div>
      </div>


      {/* Content */}
      <section className="mb-4">
        <img
          src={
            employee.image
              ? `http://localhost:5000/uploads/${employee.image}`
              : 'https://via.placeholder.com/80?text=?'
          }
          alt={employee.name}
          className="rounded object-fit-cover mb-3"
          style={{ width: '80px', height: '80px' }}
        />

        <div className="row gy-4 gx-5 text-sm">
          {detailFields.map(renderDetailItem)}
        </div>
      </section>
    </main>
  );
};

export default ViewEmployeeDetails;
