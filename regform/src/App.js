import React, { useState } from 'react';
import './App.css';

const colleges = {
  'Engineering College': ['CSE', 'ECE', 'EEE', 'Mechanical'],
  'Arts College': ['English', 'History', 'Economics'],
  'Science College': ['Physics', 'Chemistry', 'Mathematics'],
};

function RegistrationForm() {
  const [form, setForm] = useState({
    name: '',
    dob: '',
    email: '',
    phone: '',
    college: '',
    dept: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Reset dept if college is changed
    if (name === 'college') {
      setForm({ ...form, college: value, dept: '' });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Registration Successful!\n' + JSON.stringify(form, null, 2));
  };

  return (
    <form className="registration-form" onSubmit={handleSubmit}>
      <h2>Registration Form</h2>
      <div className="form-group">
        <label>Name:</label>
        <input name="name" value={form.name} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>DOB:</label>
        <input type="date" name="dob" value={form.dob} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Email:</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Phone Number:</label>
        <input name="phone" value={form.phone} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>College:</label>
        <select name="college" value={form.college} onChange={handleChange} required>
          <option value="">Select College</option>
          {Object.keys(colleges).map((college) => (
            <option key={college} value={college}>{college}</option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Dept.:</label>
        <select name="dept" value={form.dept} onChange={handleChange} required disabled={!form.college}>
          <option value="">Select Department</option>
          {form.college &&
            colleges[form.college].map((dept) => (
              <option key={dept} value={dept}>{dept}</option>
            ))
          }
        </select>
      </div>
      <button type="submit" className="submit-btn">Register</button>
    </form>
  );
}

export default RegistrationForm;
