const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

// Home / Dashboard
router.get('/', studentController.getDashboard);

// Students List
router.get('/students', studentController.getStudents);

// Add Student Form
router.get('/students/new', studentController.getAddStudent);

// Create Student
router.post('/students', studentController.postAddStudent);

// View Student Details
router.get('/students/:id', studentController.getStudent);

// Edit Student Form
router.get('/students/edit/:id', studentController.getEditStudent);

// Update Student
router.put('/students/:id', studentController.putEditStudent);

// Delete Student
router.delete('/students/:id', studentController.deleteStudent);

module.exports = router;
