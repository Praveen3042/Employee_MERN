const employeeModel = require('../models/EmployeModel');

// Create new employee
exports.createEmployee = (req, res) => {
  try {
    const { name, employeeId, department, designation, project, type, status } = req.body;
    const image = req.file?.filename || null;

    const newEmployee = { name, employeeId, department, designation, project, type, status, image };

    employeeModel.addEmployee(newEmployee, (err, result) => {
      if (err) {
        console.error('Error adding employee:', err);

        // ✅ Check if validation error
        if (err.message.includes("Name") || err.message.includes("Employee ID")) {
          return res.status(400).json({ error: err.message });
        }

        return res.status(500).json({ error: 'Failed to add employee' });
      }

      res.status(201).json({ message: 'Employee added', id: result.insertId });
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get all employees
exports.getEmployees = (req, res) => {
  employeeModel.getAllEmployees((err, results) => {
    if (err) {
      console.error('Error fetching employees:', err);
      return res.status(500).json({ error: 'Failed to retrieve employees' });
    }
    res.json(results);
  });
};

// Get employee by ID
exports.getEmployeeById = (req, res) => {
  const { id } = req.params;

  employeeModel.getEmployeeById(id, (err, result) => {
    if (err) {
      console.error('Error fetching employee:', err);
      return res.status(500).json({ error: 'Failed to retrieve employee' });
    }

    if (!result) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json(result);
  });
};

// Update employee
exports.updateEmployee = (req, res) => {
  const { name, employeeId, department, designation, project, type, status } = req.body;
  const image = req.file?.filename || null;

  const updatedEmployee = { name, employeeId, department, designation, project, type, status, image };

  employeeModel.updateEmployee(req.params.id, updatedEmployee, (err, result) => {
    if (err) {
      console.error('Error updating employee:', err);

      // ✅ Validation error check
      if (err.message.includes("Name") || err.message.includes("Employee ID")) {
        return res.status(400).json({ error: err.message });
      }

      return res.status(500).json({ error: 'Failed to update employee' });
    }

    res.json({ message: 'Employee updated successfully' });
  });
};

// Delete employee
exports.deleteEmployee = (req, res) => {
  const { id } = req.params;

  employeeModel.deleteEmployee(id, (err, result) => {
    if (err) {
      console.error('Error deleting employee:', err);
      return res.status(500).json({ error: 'Failed to delete employee' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json({ message: 'Employee deleted successfully' });
  });
};
