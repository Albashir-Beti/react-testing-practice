
import { useState } from 'react';
import './StudentForm.css';

function StudentForm({ onAddStudent }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !course.trim()) {
      return;
    }

    onAddStudent({
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      course,
      status: 'Active',
    });

    setName('');
    setEmail('');
    setCourse('');
  };

  return (
    <section className="form-section">
      <div className="section-heading">
        <h3>Register New Student</h3>
        <p>Add a new student to your records.</p>
      </div>

      <form onSubmit={handleSubmit} className="student-form">
        <input
          type="text"
          placeholder="Student full name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <select
          value={course}
          onChange={(event) => setCourse(event.target.value)}
          required
        >
          <option value="">Select course</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Software Engineering">Software Engineering</option>
          <option value="Information Technology">Information Technology</option>
        </select>

        <button type="submit">Add Student</button>
      </form>
    </section>
  );
}

export default StudentForm;
