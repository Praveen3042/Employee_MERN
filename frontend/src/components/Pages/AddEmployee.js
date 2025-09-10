import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddEmployee = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    employeeId: '',
    department: '',
    designation: '',
    project: '',
    type: '',
    status: ''
  });

  const [photo, setPhoto] = useState(null);
  const [errors, setErrors] = useState({}); // ✅ store validation errors

  const handleChange = ({ target: { id, value } }) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleFileChange = (e) => {
    setPhoto(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({}); // clear previous errors

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));
    if (photo) data.append('photo', photo);

    try {
      const res = await fetch('http://localhost:5000/api/employees', {
        method: 'POST',
        body: data,
      });

      if (res.ok) {
        alert('Employee added successfully');
        navigate('/');
      } else {
        const err = await res.json();

        // ✅ Show validation error below input
        if (res.status === 400) {
          if (err.error.includes("Name")) {
            setErrors(prev => ({ ...prev, name: err.error }));
          }
          if (err.error.includes("Employee ID")) {
            setErrors(prev => ({ ...prev, employeeId: err.error }));
          }
        } else {
          alert('Error: ' + (err.error || 'Failed to add employee'));
        }
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('Error submitting form');
    }
  };

  const departments = ['Marketing', 'Sales', 'Development', 'HR'];
  const designations = ['Manager', 'Developer', 'Designer', 'Intern'];
  const types = ['Full-time', 'Part-time', 'Contract'];
  const statuses = ['Active', 'Inactive', 'On Leave'];

  return (
    <main className="container py-4 flex-grow-1 overflow-auto">
      {/* Header */}
      <div className="d-flex align-items-center gap-3 mb-4 fs-3">
        <i
          className="fa-solid fa-chevron-left"
          style={{ cursor: 'pointer' }}
          onClick={() => navigate(-1)}
        ></i>
        <h1 className="h5 fw-semibold mb-0 fs-3">Add Employee</h1>
      </div>

      {/* Navigation */}
      <div className="bg-white mb-4 border-bottom fw-semibold">
        <div className="d-inline-flex align-items-center gap-2 border-bottom border-primary pb-1 text-primary fw-semibold">
          <i className="fas fa-user"></i>
          <span>Personal Information</span>
        </div>
      </div>

      {/* Form */}
      <form className="container p-" onSubmit={handleSubmit} encType="multipart/form-data">
        {/* Photo Upload */}
        <div className="d-flex justify-content-start mb-4">
          <label
            htmlFor="photo"
            className="border border-secondary-subtle rounded d-flex justify-content-center align-items-center"
            style={{
              width: '100px',
              height: '100px',
              cursor: 'pointer',
              overflow: 'hidden'
            }}
          >
            {photo ? (
              <img
                src={URL.createObjectURL(photo)}
                alt="Preview"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <i className="fas fa-camera text-secondary"></i>
            )}
          </label>
          <input
            type="file"
            id="photo"
            className="d-none"
            accept="image/*"
            onChange={handleFileChange}
          />
        </div>

        {/* Form Fields */}
        <div className="row g-4">
          {[
            { id: 'name', label: 'Name', type: 'text', required: true },
            { id: 'employeeId', label: 'Employee ID', type: 'text', required: true },
            { id: 'project', label: 'Project', type: 'text', required: false }
          ].map(({ id, label, type, required }) => (
            <div className="col-md-6" key={id}>
              <label htmlFor={id} className="form-label fw-semibold">
                {label}
              </label>
              <input
                type={type}
                id={id}
                className={`form-control ${errors[id] ? 'is-invalid' : ''}`}
                value={formData[id]}
                onChange={handleChange}
                required={required}
              />
              {errors[id] && <div className="invalid-feedback">{errors[id]}</div>}
            </div>
          ))}

          {[
            { id: 'department', label: 'Department', options: departments },
            { id: 'designation', label: 'Designation', options: designations },
            { id: 'type', label: 'Type', options: types },
            { id: 'status', label: 'Status', options: statuses }
          ].map(({ id, label, options }) => (
            <div className="col-md-6" key={id}>
              <label htmlFor={id} className="form-label fw-semibold">{label}</label>
              <select
                id={id}
                className="form-select"
                value={formData[id]}
                onChange={handleChange}
                required
              >
                <option value="">Select {label}</option>
                {options.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="d-flex justify-content-end gap-3 mt-4">
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Confirm
          </button>
        </div>
      </form>
    </main>
  );
};

export default AddEmployee;
