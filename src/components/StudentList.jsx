import React from 'react';

const StudentList = ({ students }) => {
  if (!students.length) return <p className="muted">No students added yet.</p>;

  const calcAverage = (s) => {
    if (!s.marks || !s.marks.length) return '-';
    const totalObt = s.marks.reduce((acc, m) => acc + m.marks, 0);
    const totalMax = s.marks.reduce((acc, m) => acc + m.maxMarks, 0);
    return ((totalObt / totalMax) * 100).toFixed(1) + '%';
  };

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Roll</th>
            <th>Name</th>
            <th>Class</th>
            <th>Attendance</th>
            <th>Avg %</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.rollNo}</td>
              <td>{s.name}</td>
              <td>{s.className}</td>
              <td>{s.attendancePercentage}%</td>
              <td>{calcAverage(s)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
