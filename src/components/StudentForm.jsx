import React, { useState } from "react";

function StudentForm({ mode, initialData, onSubmit, onCancel }) {
  const [name, setName] = useState(initialData?.name || "");
  const [section, setSection] = useState(initialData?.section || "");
  const [marks, setMarks] = useState(initialData?.marks || "");
  const [grade, setGrade] = useState(initialData?.grade || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    const student = {
      name,
      section,
      marks: Number(marks),
      grade,
    };

    onSubmit(student);
  };

  return (
    <div className="form-container">
      <h2 className="form-title">
        {mode === "edit" ? "✏️ Edit Student Record" : "➕ Add New Student"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="name">
            👤 Student Name
          </label>
          <input
            id="name"
            className="form-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter student's full name"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="section">
            🏫 Section
          </label>
          <input
            id="section"
            className="form-input"
            type="text"
            value={section}
            onChange={(e) => setSection(e.target.value)}
            placeholder="e.g., A, B, C"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="marks">
            📊 Marks Obtained (out of 100)
          </label>
          <input
            id="marks"
            className="form-input"
            type="number"
            min="0"
            max="100"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
            placeholder="Enter marks (0-100)"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="grade">
            🏆 Grade
          </label>
          <input
            id="grade"
            className="form-input"
            type="text"
            value={grade}
            onChange={(e) => setGrade(e.target.value.toUpperCase())}
            placeholder="e.g., A+, A, B, C, D, F"
            required
          />
        </div>

        <div className="form-actions">
          <button className="btn btn-primary" type="submit">
            {mode === "edit" ? "💾 Save Changes" : "➕ Add Student"}
          </button>
          <button
            className="btn btn-secondary"
            type="button"
            onClick={onCancel}
          >
            ❌ Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default StudentForm;
