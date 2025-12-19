const Grade = require('../models/Grade');
const User = require('../models/User');

const calculateGrade = (marks) => {
  if (marks >= 90) return 'A+';
  if (marks >= 85) return 'A';
  if (marks >= 80) return 'A-';
  if (marks >= 75) return 'B+';
  if (marks >= 70) return 'B';
  if (marks >= 65) return 'B-';
  if (marks >= 60) return 'C+';
  if (marks >= 55) return 'C';
  if (marks >= 50) return 'C-';
  if (marks >= 45) return 'D';
  return 'F';
};

const submitGrade = async (req, res) => {
  try {
    console.log('Received request body:', req.body);
    const { studentId, subjects, semester } = req.body;
    
    const student = await User.findOne({ studentId, role: 'student' });
    if (!student) {
      console.log('Student not found:', studentId);
      return res.status(404).json({ message: 'Student not found' });
    }

    const grades = subjects.map(sub => ({
      studentId,
      subject: sub.subject,
      grade: calculateGrade(sub.marks),
      marks: sub.marks,
      credits: sub.credits,
      semester,
      submittedBy: req.user._id
    }));

    console.log('Saving grades:', grades);
    const savedGrades = await Grade.insertMany(grades);
    console.log('Grades saved successfully');
    res.status(201).json(savedGrades);
  } catch (error) {
    console.error('Submit grade error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateGrade = async (req, res) => {
  try {
    const { id } = req.params;
    const { subject, marks, credits, semester } = req.body;

    const updatedGrade = await Grade.findByIdAndUpdate(
      id,
      { 
        subject, 
        grade: calculateGrade(marks), 
        marks, 
        credits, 
        semester 
      },
      { new: true }
    );

    if (!updatedGrade) {
      return res.status(404).json({ message: 'Grade not found' });
    }

    res.json(updatedGrade);
  } catch (error) {
    console.error('Update error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getStudentGrades = async (req, res) => {
  try {
    const studentId = req.user.role === 'student' ? req.user.studentId : req.params.studentId;
    const { semester } = req.query;
    
    let query = { studentId };
    if (semester) query.semester = semester;
    
    const grades = await Grade.find(query)
      .populate('submittedBy', 'name')
      .sort({ semester: 1, subject: 1 });
    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllGrades = async (req, res) => {
  try {
    const grades = await Grade.find().populate('submittedBy', 'name');
    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { submitGrade, updateGrade, getStudentGrades, getAllGrades };