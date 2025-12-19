import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/App.css';

const Register = ({ onToggle }) => {
  const [formData, setFormData] = useState({
    email: '', password: '', name: '', role: 'student', studentId: ''
  });
  const [error, setError] = useState('');
  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(formData);
    } catch (err) {
      setError('Registration failed');
    }
  };

  return (
    <div className="auth-container">
      <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>Register</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="form-input"
            required
          />
        </div>
        <div className="form-group">
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="form-input"
            required
          />
        </div>
        <div className="form-group">
          <input
            type="password"
            placeholder="Password (min 6 characters)"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="form-input"
            required
          />
        </div>
        <div className="form-group">
          <select
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value, studentId: e.target.value === 'staff' ? '' : formData.studentId })}
            className="form-input"
          >
            <option value="student">Student</option>
            <option value="staff">Staff</option>
          </select>
        </div>
        {formData.role === 'student' && (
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
        )}
        {error && <div className="error-message">{error}</div>}
        <button type="submit" className="btn btn-success" style={{ width: '100%' }}>
          Register
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '20px' }}>
        Already have an account? <button onClick={onToggle} style={{ background: 'none', border: 'none', color: '#667eea', cursor: 'pointer', textDecoration: 'underline' }}>Login</button>
      </p>
    </div>
  );
};

export default Register;