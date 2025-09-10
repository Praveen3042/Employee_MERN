import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const EditEmployee = () => {
  const navigate = useNavigate();
  const { id } = useParams();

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
  const [existingImage, setExistingImage] = useState('');
  const [errors, setErrors] = useState({}); // ✅ validation errors

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/employees/${id}`);
        if (!res.ok) throw new Error('Failed to fetch employee');
        const data = await res.json();
        setFormData({
          name: data.name,
          employeeId: data.employeeId,
          department: data.department,
          designation: data.designation,
          project: data.project,
          type: data.type,
          status: data.status
        });
        setExistingImage(data.image);
      } catch (error) {
        console.error('Failed to load employee data:', error);
      }
    };

    fetchEmployee();
  }, [id]);

  const handleChange = ({ target: { id, value } }) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleFileChange = (e) => {
    setPhoto(e.target.files[0]);
  };

  // ✅ Validation function
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (!/^[A-Za-z\s]+$/.test(formData.name)) {
      newErrors.name = "Name must contain only letters";
    }

    if (!formData.employeeId.trim()) {
      newErrors.employeeId = "Employee ID is required";
    } else if (!/^123\d*$/.test(formData.employeeId)) {
      newErrors.employeeId = "Employee ID must start with 123";
    }

    if (photo && !["image/jpeg", "image/png"].includes(photo.type)) {
      newErrors.photo = "Only JPG or PNG images are allowed";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return; // stop submit if validation fails

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));
    if (photo) data.append('photo', photo);

    try {
      const res = await fetch(`http://localhost:5000/api/employees/${id}`, {
        method: 'PUT',
        body: data
      });

      if (res.ok) {
        alert('Employee updated successfully');
        navigate('/');
      } else {
        const err = await res.json();
        alert('Error: ' + (err.message || 'Failed to update employee'));
      }
    } catch (error) {
      console.error(error);
      alert('Error submitting form');
    }
  };

  const selectOptions = {
    department: ['Marketing', 'Sales', 'Development', 'HR'],
    designation: ['Manager', 'Developer', 'Designer', 'Intern'],
    type: ['Full-time', 'Part-time', 'Contract'],
    status: ['Active', 'Inactive', 'On Leave']
  };

  const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

  return (
    <main className="container py-4 flex-grow-1 overflow-auto">
      {/* Header */}
      <div className="d-flex align-items-center gap-3 mb-4 fs-3">
        <i
          className="fa-solid fa-chevron-left"
          style={{ cursor: 'pointer' }}
          onClick={() => navigate(-1)}
        ></i>
        <h1 className="h5 fw-semibold mb-0 fs-3 ">Edit Employee</h1>
      </div>

      <div className="bg-white mb-4 border-bottom fw-semibold">
        <div className="d-inline-flex align-items-center gap-2 border-bottom border-primary pb-1 text-primary fw-semibold">
          <i className="fas fa-user"></i>
          <span>Personal Information</span>
        </div>
      </div>

      {/* Form */}
      <form className="container" onSubmit={handleSubmit} encType="multipart/form-data">
        {/* Image Upload */}
        <div className="d-flex justify-content-start mb-4">
          <label
            htmlFor="photo"
            className="border border-secondary-subtle rounded d-flex justify-content-center align-items-center overflow-hidden"
            style={{ width: '100px', height: '100px', cursor: 'pointer' }}
          >
            {photo ? (
              <img
                src={URL.createObjectURL(photo)}
                alt="Preview"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : existingImage ? (
              <img
                src={`http://localhost:5000/uploads/${existingImage}`}
                alt="Employee"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <i className="fas fa-camera text-secondary"></i>
            )}
          </label>
          <input type="file" id="photo" className="d-none" accept="image/*" onChange={handleFileChange} />
        </div>
        {errors.photo && <div className="text-danger small">{errors.photo}</div>}

        {/* Dynamic Form Fields */}
        <div className="row g-4">
          {Object.entries(formData).map(([key, value]) => (
            <div className="col-md-6" key={key}>
              <label htmlFor={key} className="form-label fw-semibold">
                {capitalize(key)}
              </label>
              {selectOptions[key] ? (
                <select
                  id={key}
                  className={`form-select ${errors[key] ? 'is-invalid' : ''}`}
                  value={value}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select {capitalize(key)}</option>
                  {selectOptions[key].map(opt => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  id={key}
                  className={`form-control ${errors[key] ? 'is-invalid' : ''}`}
                  value={value}
                  onChange={handleChange}
                  required
                />
              )}
              {errors[key] && <div className="invalid-feedback">{errors[key]}</div>}
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="d-flex justify-content-end gap-3 mt-4">
          <button type="button" className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Save Changes
          </button>
        </div>
      </form>
    </main>
  );
};

export default EditEmployee;
