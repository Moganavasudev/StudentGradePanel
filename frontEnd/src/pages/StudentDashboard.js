import React, { useState, useEffect } from 'react';
import { gradeService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import '../styles/App.css';

const StudentDashboard = () => {
  const [grades, setGrades] = useState([]);
  const [selectedSemester, setSelectedSemester] = useState('');
  const [semesters, setSemesters] = useState([]);
  const { user, logout } = useAuth();

  useEffect(() => {
    loadGrades();
  }, [selectedSemester]);

  const loadGrades = async () => {
    try {
      const data = await gradeService.getStudentGrades(null, selectedSemester);
      setGrades(data);
      
      if (!selectedSemester) {
        const uniqueSemesters = [...new Set(data.map(g => g.semester))];
        setSemesters(uniqueSemesters);
      }
    } catch (error) {
      console.error('Error loading grades:', error);
    }
  };

  const calculateGPA = () => {
    if (grades.length === 0) return '0.00';
    const gradePoints = { 
      'A+': 10, 'A': 9, 'A-': 9,
      'B+': 8, 'B': 7, 'B-': 7,
      'C+': 6, 'C': 6, 'C-': 6,
      'D': 5, 'F': 0
    };
    
    let totalQualityPoints = 0;
    let totalCredits = 0;
    
    grades.forEach(grade => {
      const points = gradePoints[grade.grade] || 0;
      const credits = parseFloat(grade.credits) || 1;
      totalQualityPoints += points * credits;
      totalCredits += credits;
    });
    
    return totalCredits > 0 ? (totalQualityPoints / totalCredits).toFixed(2) : '0.00';
  };

  return (
    <div className="container">
      <div className="dashboard">
        <div className="header">
          <div>
            <h1>STUDENT DASHBOARD</h1>
            <h2 style={{ color: '#667eea', textTransform: 'uppercase', letterSpacing: '2px' }}>{user?.name}</h2>
            <p>Student ID: {user?.studentId}</p>
          </div>
          <button onClick={logout} className="btn btn-danger">Logout</button>
        </div>

        <div className="filter-section">
          <label>Filter by Semester:</label>
          <select 
            value={selectedSemester} 
            onChange={(e) => setSelectedSemester(e.target.value)}
            className="form-input" 
            style={{ width: 'auto' }}
          >
            <option value="">All Semesters</option>
            {semesters.map(sem => (
              <option key={sem} value={sem}>{sem}</option>
            ))}
          </select>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Subjects</h3>
            <div className="stat-number">{grades.length}</div>
          </div>
          <div className="stat-card">
            <h3>Total Credits</h3>
            <div className="stat-number">{grades.reduce((sum, g) => sum + (parseFloat(g.credits) || 1), 0)}</div>
          </div>
          <div className="stat-card">
            <h3>GPA</h3>
            <div className="stat-number">{calculateGPA()}</div>
          </div>
          <div className="stat-card">
            <h3>Average Marks</h3>
            <div className="stat-number">
              {grades.length > 0 ? (grades.reduce((sum, g) => sum + g.marks, 0) / grades.length).toFixed(1) : 0}%
            </div>
          </div>
        </div>

        <div>
          <h2>My Grades {selectedSemester && `- ${selectedSemester}`}</h2>
          {grades.length === 0 ? (
            <div className="no-data">No grades available for the selected criteria.</div>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Grade</th>
                    <th>Marks</th>
                    <th>Credits</th>
                    <th>Semester</th>
                    <th>Submitted By</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map((grade) => (
                    <tr key={grade._id}>
                      <td>{grade.subject}</td>
                      <td><strong>{grade.grade}</strong></td>
                      <td>{grade.marks}%</td>
                      <td>{grade.credits}</td>
                      <td>{grade.semester}</td>
                      <td>{grade.submittedBy?.name}</td>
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

export default StudentDashboard;