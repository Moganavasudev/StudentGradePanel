const express = require('express');
const { body } = require('express-validator');
const { auth, requireRole } = require('../middleware/auth');
const { submitGrade, updateGrade, getStudentGrades, getAllGrades } = require('../controllers/gradeController');

const router = express.Router();

router.post('/', auth, requireRole('staff'), [
  body('studentId').notEmpty(),
  body('subjects').isArray().notEmpty(),
  body('subjects.*.subject').notEmpty(),
  body('subjects.*.marks').isNumeric().isFloat({ min: 0, max: 100 }),
  body('subjects.*.credits').isNumeric().isFloat({ min: 1, max: 6 }),
  body('semester').notEmpty()
], submitGrade);

router.put('/:id', auth, requireRole('staff'), updateGrade);

router.get('/student/:studentId?', auth, getStudentGrades);

router.get('/', auth, requireRole('staff'), getAllGrades);

module.exports = router;