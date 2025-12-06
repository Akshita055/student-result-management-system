import React from "react";

function StudentList({
  students,
  onLoadStudents,
  onAddStudent,
  onEditStudent,
  onDeleteStudent,
  onViewDetails,
}) {
  // ✅ SORT STUDENTS BY NAME (ALPHABETICAL ORDER)
  const sortedStudents = [...students].sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  const getGradeClass = (grade) => {
    const g = grade?.toUpperCase();
    if (g === 'A' || g === 'A+') return 'grade-a';
    if (g === 'B' || g === 'B+') return 'grade-b';
    if (g === 'C' || g === 'C+') return 'grade-c';
    if (g === 'D' || g === 'D+') return 'grade-d';
    return 'grade-f';
  };

  return (
    <div>
      <div className="list-header">
        <h2 className="list-title">📚 Student Directory</h2>
        <div className="list-actions">
          <button className="btn btn-primary" onClick={onLoadStudents}>
            🔄 Load Students
          </button>
          <button className="btn btn-success" onClick={onAddStudent}>
            ➕ Add New Student
          </button>
        </div>
      </div>

      {sortedStudents.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <p className="empty-state-text">No students found</p>
          <p className="empty-state-subtext">Click "Load Students" to fetch data or "Add New Student" to create one</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="student-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Student Name</th>
                <th>Section</th>
                <th>Marks Obtained</th>
                <th>Grade</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {sortedStudents.map((stu, index) => (
                <tr key={stu.id}>
                  <td><strong>{index + 1}</strong></td>
                  <td><strong>{stu.name}</strong></td>
                  <td>{stu.section}</td>
                  <td><strong>{stu.marks}</strong> / 100</td>
                  <td>
                    <span className={`grade-badge ${getGradeClass(stu.grade)}`}>
                      {stu.grade}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn btn-primary btn-sm" onClick={() => onViewDetails(stu)}>
                        👁️ View
                      </button>
                      <button className="btn btn-warning btn-sm" onClick={() => onEditStudent(stu)}>
                        ✏️ Edit
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => onDeleteStudent(stu.id)}>
                        🗑️ Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StudentList;
