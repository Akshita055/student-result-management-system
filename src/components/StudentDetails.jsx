import React from "react";

function StudentDetails({ student, onBack }) {
  if (!student) {
    return (
      <div className="details-container">
        <div className="empty-state">
          <div className="empty-state-icon">❓</div>
          <p className="empty-state-text">No student selected</p>
          <button className="btn btn-primary" onClick={onBack}>
            ⬅️ Back to List
          </button>
        </div>
      </div>
    );
  }

  const getGradeClass = (grade) => {
    const g = grade?.toUpperCase();
    if (g === 'A' || g === 'A+') return 'grade-a';
    if (g === 'B' || g === 'B+') return 'grade-b';
    if (g === 'C' || g === 'C+') return 'grade-c';
    if (g === 'D' || g === 'D+') return 'grade-d';
    return 'grade-f';
  };

  const getPerformanceMessage = (marks) => {
    if (marks >= 90) return "Outstanding Performance! 🌟";
    if (marks >= 75) return "Excellent Work! 🎉";
    if (marks >= 60) return "Good Progress! 👍";
    if (marks >= 40) return "Keep Improving! 💪";
    return "Needs Attention 📚";
  };

  return (
    <div className="details-container">
      <h2 className="details-title">📋 Student Profile</h2>
      
      <div className="details-card">
        <div className="detail-item">
          <span className="detail-label">🆔 Student ID:</span>
          <span className="detail-value">{student.id}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">👤 Full Name:</span>
          <span className="detail-value">{student.name}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">🏫 Section:</span>
          <span className="detail-value">{student.section}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">📊 Marks:</span>
          <span className="detail-value"><strong>{student.marks}</strong> out of 100</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">🏆 Grade:</span>
          <span className="detail-value">
            <span className={`grade-badge ${getGradeClass(student.grade)}`}>
              {student.grade}
            </span>
          </span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">📈 Performance:</span>
          <span className="detail-value"><strong>{getPerformanceMessage(student.marks)}</strong></span>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <button className="btn btn-primary" onClick={onBack}>
          ⬅️ Back to Student List
        </button>
      </div>
    </div>
  );
}

export default StudentDetails;
