import React, { useEffect, useState } from 'react';
import API from '../api';
import StudentForm from './StudentForm';
import StudentList from './StudentList';

const Dashboard = ({ user }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStudents = async () => {
    try {
      const res = await API.get('/students');
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleStudentCreated = () => {
    fetchStudents();
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Dashboard</h2>
        <p className="muted">
          Manage students, marks, and attendance records easily.
        </p>
      </div>

      <div className="dashboard-grid">
        <section className="card">
          <h3>Add / Update Student</h3>
          <StudentForm onSuccess={handleStudentCreated} />
        </section>

        <section className="card">
          <h3>Student List & Progress</h3>
          {loading ? <p>Loading students...</p> : <StudentList students={students} />}
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
