const db = require('../config/DB');

// === Regex Rules ===
const nameRegex = /^[^0-9]+$/;     // no numbers allowed
const employeeIdRegex = /^[0-9]+$/; // digits only

// Add a new employee
const addEmployee = (data, callback) => {
  // Validation
  if (!nameRegex.test(data.name)) {
    return callback(new Error("Name cannot contain numbers."), null);
  }
  if (!employeeIdRegex.test(data.employeeId)) {
    return callback(new Error("Employee ID must be digits only."), null);
  }

  const sql = `
    INSERT INTO employees 
    (name, employeeId, department, designation, project, type, status, image)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    data.name,
    data.employeeId,
    data.department,
    data.designation,
    data.project,
    data.type,
    data.status,
    data.image || null,
  ];

  db.query(sql, values, callback);
};

// Get all employees
const getAllEmployees = (callback) => {
  const sql = 'SELECT * FROM employees ORDER BY id DESC';
  db.query(sql, callback);
};

// Get employee by ID
const getEmployeeById = (id, callback) => {
  const sql = 'SELECT * FROM employees WHERE id = ?';
  db.query(sql, [id], (err, results) => {
    if (err) return callback(err, null);
    callback(null, results[0]); // Return single employee
  });
};

// Update employee
const updateEmployee = (id, data, callback) => {
  // Validation
  if (data.name && !nameRegex.test(data.name)) {
    return callback(new Error("Name cannot contain numbers."), null);
  }
  if (data.employeeId && !employeeIdRegex.test(data.employeeId)) {
    return callback(new Error("Employee ID must be digits only."), null);
  }

  const fields = [
    'name', 'employeeId', 'department', 'designation',
    'project', 'type', 'status'
  ];

  // Only include image if it's present
  if (data.image) fields.push('image');

  const setClause = fields.map(field => `${field} = ?`).join(', ');
  const values = fields.map(field => data[field]);

  const sql = `UPDATE employees SET ${setClause} WHERE id = ?`;
  db.query(sql, [...values, id], callback);
};

// Delete employee
const deleteEmployee = (id, callback) => {
  const sql = 'DELETE FROM employees WHERE id = ?';
  db.query(sql, [id], callback);
};

// Export all functions
module.exports = {
  addEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee
};
