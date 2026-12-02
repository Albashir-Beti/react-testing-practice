
import { useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import { getStudentStats } from './utils/studentUtils';
import './App.css';

const initialStudents = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    course: 'Computer Science',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Mary James',
    email: 'mary@example.com',
    course: 'Software Engineering',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Peter Smith',
    email: 'peter@example.com',
    course: 'Information Technology',
    status: 'Graduated',
  },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [searchTerm, setSearchTerm] = useState('');

  const stats = getStudentStats(students);

  const handleAddStudent = (newStudent) => {
    setStudents((previousStudents) => [
      ...previousStudents,
      newStudent,
    ]);
  };

  const handleDeleteStudent = (studentId) => {
    setStudents((previousStudents) =>
      previousStudents.filter((student) => student.id !== studentId)
    );
  };

  return (
    <main className="app">
      <header className="app-header">
        <div>
          <h1>StudentHub</h1>
          <p>Student Management System</p>
        </div>
      </header>

      <section className="dashboard">
        <div className="welcome-section">
          <div>
            <h2>Dashboard Overview</h2>
            <p>Welcome back! Here's what's happening with your students.</p>
          </div>
          <span className="admin-badge">Admin Panel</span>
        </div>

        <div className="stats-grid">
          <article className="stat-card">
            <span>Total Students</span>
            <h3>{stats.total}</h3>
          </article>

          <article className="stat-card">
            <span>Active Students</span>
            <h3>{stats.active}</h3>
          </article>

          <article className="stat-card">
            <span>Graduated Students</span>
            <h3>{stats.graduated}</h3>
          </article>
        </div>

        <StudentForm onAddStudent={handleAddStudent} />

        <StudentList
          students={students}
          onDeleteStudent={handleDeleteStudent}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
      </section>
    </main>
  );
}

export default App;
