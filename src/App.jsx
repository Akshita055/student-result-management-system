import React, { useState } from "react";
import "./App.css";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [currentView, setCurrentView] = useState("list");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [formMode, setFormMode] = useState("add");

  const handleLoadStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleAddStudentClick = () => {
    setFormMode("add");
    setSelectedStudent(null);
    setCurrentView("form");
  };

  const handleEditStudentClick = (student) => {
    setFormMode("edit");
    setSelectedStudent(student);
    setCurrentView("form");
  };

  const handleDeleteStudentClick = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    await deleteStudent(id);
    alert("Student deleted! Reload list.");
  };

  const handleViewDetailsClick = (student) => {
    setSelectedStudent(student);
    setCurrentView("details");
  };

  const handleFormSubmit = async (data) => {
    if (formMode === "add") {
      await createStudent(data);
      alert("Student added!");
    } else {
      await updateStudent(selectedStudent.id, data);
      alert("Student updated!");
    }

    setCurrentView("list");
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">🎓 Student Result Management</h1>
        <p className="app-subtitle">Academic Performance Tracker</p>
      </header>

      <div className="content-card">
        {currentView === "list" && (
          <StudentList
            students={students}
            onLoadStudents={handleLoadStudents}
            onAddStudent={handleAddStudentClick}
            onEditStudent={handleEditStudentClick}
            onDeleteStudent={handleDeleteStudentClick}
            onViewDetails={handleViewDetailsClick}
          />
        )}

        {currentView === "form" && (
          <StudentForm
            mode={formMode}
            initialData={selectedStudent}
            onSubmit={handleFormSubmit}
            onCancel={() => setCurrentView("list")}
          />
        )}

        {currentView === "details" && (
          <StudentDetails
            student={selectedStudent}
            onBack={() => setCurrentView("list")}
          />
        )}
      </div>
    </div>
  );
}

export default App;
