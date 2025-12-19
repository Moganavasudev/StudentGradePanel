const mongoose = require('mongoose');

const gradeSchema = new mongoose.Schema({
  studentId: { type: String, required: true },
  subject: { type: String, required: true },
  grade: { type: String, required: true },
  marks: { type: Number, required: true, min: 0, max: 100 },
  credits: { type: Number, required: true, min: 1, max: 6 },
  semester: { type: String, required: true },
  submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Grade', gradeSchema);