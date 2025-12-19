import React, { useState, useEffect } from 'react';
import { gradeService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import '../styles/App.css';

const StaffDashboard = () => {
  const [grades, setGrades] = useState([]);
  const [formData, setFormData] = useState({
    studentId: '', semester: '', subjects: [{ subject: '', marks: '', credits: '' }]
  });
  const [editingId, setEditingId] = useState(null);
  const { logout } = useAuth();

  const getGradeFromMarks = (marks) => {
    if (!marks) return '';
    const m = parseInt(marks);
    if (m >= 90) return 'A+';
    if (m >= 85) return 'A';
    if (m >= 80) return 'A-';
    if (m >= 75) return 'B+';
    if (m >= 70) return 'B';
    if (m >= 65) return 'B-';
    if (m >= 60) return 'C+';
    if (m >= 55) return 'C';
    if (m >= 50) return 'C-';
    if (m >= 45) return 'D';
    return 'F';
  };

  useEffect(() => {
    loadGrades();
  }, []);

  const loadGrades = async () => {
    try {
      console.log('Loading grades...');
      const data = await gradeService.getAllGrades();
      console.log('Loaded grades:', data);
      setGrades(data);
    } catch (error) {
      console.error('Error loading grades:', error);
      alert('Error loading grades: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Submitting form data:', formData);
    try {
      if (editingId) {
        const updateData = {
          subject: formData.subjects[0].subject,
          marks: formData.subjects[0].marks,
          credits: formData.subjects[0].credits,
          semester: formData.semester
        };
        await gradeService.updateGrade(editingId, updateData);
        setEditingId(null);
      } else {
        const submitData = {
          studentId: formData.studentId,
          semester: formData.semester,
          subjects: formData.subjects
        };
        console.log('Sending to API:', submitData);
        await gradeService.submitGrade(submitData);
      }
      setFormData({ studentId: '', semester: '', subjects: [{ subject: '', marks: '', credits: '' }] });
      await loadGrades();
      alert('Grades submitted successfully!');
    } catch (error) {
      console.error('Error submitting grade:', error);
      alert('Error submitting grades: ' + (error.response?.data?.message || error.message));
    }
  };

  const addSubject = () => {
    setFormData({
      ...formData,
      subjects: [...formData.subjects, { subject: '', marks: '', credits: '' }]
    });
  };

  const removeSubject = (index) => {
    const newSubjects = formData.subjects.filter((_, i) => i !== index);
    setFormData({ ...formData, subjects: newSubjects });
  };

  const updateSubject = (index, field, value) => {
    const newSubjects = [...formData.subjects];
    newSubjects[index][field] = value;
    setFormData({ ...formData, subjects: newSubjects });
  };

  const handleEdit = (grade) => {
    setFormData({
      studentId: grade.studentId,
      semester: grade.semester,
      subjects: [{ subject: grade.subject, marks: grade.marks, credits: grade.credits }]
    });
    setEditingId(grade._id);
  };

  return (
    <div className="container">
      <div className="dashboard">
        <div className="header">
          <div>
            <h1>STAFF DASHBOARD</h1>
            <h2 style={{ color: '#667eea', textTransform: 'uppercase', letterSpacing: '2px' }}>{useAuth().user?.name}</h2>
            <p>Manage student grades and records</p>
          </div>
          <button onClick={logout} className="btn btn-danger">Logout</button>
        </div>

        <div className="form-section">
          <h2>{editingId ? 'Edit Grade' : 'Submit Grades for Semester'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-grid" style={{ marginBottom: '20px' }}>
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Student ID"
                  value={formData.studentId}
                  onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Semester"
                  value={formData.semester}
                  onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                  className="form-input"
                  required
                />
              </div>
            </div>
            
            <h3>Subjects</h3>
            {formData.subjects.map((subject, index) => (
              <div key={index} className="subject-row">
                <input
                  type="text"
                  placeholder="Subject Name"
                  value={subject.subject}
                  onChange={(e) => updateSubject(index, 'subject', e.target.value)}
                  className="form-input"
                  required
                />
                <input
                  type="number"
                  placeholder="Marks (0-100)"
                  min="0"
                  max="100"
                  value={subject.marks}
                  onChange={(e) => updateSubject(index, 'marks', e.target.value)}
                  className="form-input"
                  required
                />
                <input
                  type="number"
                  placeholder="Credits"
                  min="1"
                  max="6"
                  value={subject.credits}
                  onChange={(e) => updateSubject(index, 'credits', e.target.value)}
                  className="form-input"
                  required
                />
                <div style={{ padding: '10px', background: '#f8f9fa', borderRadius: '4px', minWidth: '60px', textAlign: 'center', fontWeight: 'bold' }}>
                  {subject.marks ? getGradeFromMarks(subject.marks) : '-'}
                </div>
                {formData.subjects.length > 1 && (
                  <button type="button" onClick={() => removeSubject(index)} className="btn btn-danger">×</button>
                )}
              </div>
            ))}
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
              <button type="button" onClick={addSubject} className="btn btn-success">+ Add Subject</button>
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Update' : 'Submit'} Grades
              </button>
            </div>
          </form>
        </div>

        <div>
          <h2>All Grades ({grades.length} records)</h2>
          {grades.length === 0 ? (
            <div className="no-data">No grades submitted yet. Submit some grades to see them here.</div>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Subject</th>
                    <th>Grade</th>
                    <th>Marks</th>
                    <th>Credits</th>
                    <th>Semester</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map((grade) => (
                    <tr key={grade._id}>
                      <td>{grade.studentId}</td>
                      <td>{grade.subject}</td>
                      <td><strong>{grade.grade}</strong></td>
                      <td>{grade.marks}%</td>
                      <td>{grade.credits}</td>
                      <td>{grade.semester}</td>
                      <td>
                        <button onClick={() => handleEdit(grade)} className="btn btn-warning">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;