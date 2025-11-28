import React, { useState } from 'react';
import API from '../api';

const StudentForm = ({ onSuccess }) => {
  const [form, setForm] = useState({
    name: '',
    rollNo: '',
    className: '',
    email: '',
    attendancePercentage: 0
  });

  const [subject, setSubject] = useState('');
  const [marks, setMarks] = useState('');
  const [maxMarks, setMaxMarks] = useState(100);
  const [markList, setMarkList] = useState([]);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const addMark = (e) => {
    e.preventDefault();
    if (!subject || !marks) return;
    setMarkList((prev) => [...prev, { subject, marks: Number(marks), maxMarks: Number(maxMarks) }]);
    setSubject('');
    setMarks('');
    setMaxMarks(100);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await API.post('/students', { ...form, marks: markList });
      setMessage('Student saved successfully!');
      setForm({
        name: '',
        rollNo: '',
        className: '',
        email: '',
        attendancePercentage: 0
      });
      setMarkList([]);
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error(err);
      setMessage('Error saving student');
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="form-grid">
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Roll No
          <input name="rollNo" value={form.rollNo} onChange={handleChange} required />
        </label>
        <label>
          Class
          <input name="className" value={form.className} onChange={handleChange} required />
        </label>
        <label>
          Email
          <input name="email" value={form.email} onChange={handleChange} />
        </label>
        <label>
          Attendance (%)
          <input
            type="number"
            name="attendancePercentage"
            value={form.attendancePercentage}
            onChange={handleChange}
            min="0"
            max="100"
          />
        </label>
      </form>

      <div className="marks-section">
        <h4>Marks</h4>
        <form onSubmit={addMark} className="marks-form">
          <input
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
          <input
            type="number"
            placeholder="Marks"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
          />
          <input
            type="number"
            placeholder="Max Marks"
            value={maxMarks}
            onChange={(e) => setMaxMarks(e.target.value)}
          />
          <button className="btn-outline" type="submit">
            Add
          </button>
        </form>
        <ul className="chip-list">
          {markList.map((m, idx) => (
            <li key={idx} className="chip">
              {m.subject}: {m.marks}/{m.maxMarks}
            </li>
          ))}
        </ul>
      </div>

      <button className="btn-primary full-width" onClick={handleSubmit}>
        Save Student
      </button>
      {message && <p className="muted">{message}</p>}
    </div>
  );
};

export default StudentForm;
