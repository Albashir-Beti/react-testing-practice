
export function getStudentStats(students) {
  return {
    total: students.length,
    active: students.filter(
      (student) => student.status === 'Active'
    ).length,
    graduated: students.filter(
      (student) => student.status === 'Graduated'
    ).length,
  };
}

export function searchStudents(students, searchTerm) {
  return students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
}
