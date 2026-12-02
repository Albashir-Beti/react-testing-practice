
import './StudentList.css';

function StudentList({
  students,
  onDeleteStudent,
  searchTerm,
  onSearchChange,
}) {
  // Filter students by name, email, or course.
  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <section className="list-section">
      <div className="list-header">
        <div>
          <h3>Student Records</h3>
          <p>Manage and monitor registered students.</p>
        </div>

        <input
          type="search"
          placeholder="Search students..."
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          aria-label="Search students"
        />
      </div>

      <div className="table-wrapper">
        <table>
          <caption className="sr-only">
            List of registered students and their details
          </caption>

          <thead>
            <tr>
              <th scope="col">Student Name</th>
              <th scope="col">Email Address</th>
              <th scope="col">Course</th>
              <th scope="col">Status</th>
              <th scope="col">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td className="student-name">
                    {student.name}
                  </td>

                  <td>{student.email}</td>

                  <td>{student.course}</td>

                  <td>
                    <span className="status-badge">
                      {student.status}
                    </span>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="delete-button"
                      onClick={() => onDeleteStudent(student.id)}
                      aria-label={`Delete ${student.name}`}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="empty-state">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default StudentList;
