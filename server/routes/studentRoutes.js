const express = require('express');
const { createStudent, getStudents, updateStudent, deleteStudent } = require('../controllers/studentcontroller');
const router = express.Router();

router.post('/student', createStudent);
router.get('/student', getStudents);
router.put('/student/:id', updateStudent);
router.delete('/student/:id', deleteStudent);

module.exports = router;