
import { describe, it, expect } from 'vitest';

import {
  getStudentStats,
  searchStudents,
} from './studentUtils';

const students = [
  { id: 1, name: 'John Doe', status: 'Active' },
  { id: 2, name: 'Mary James', status: 'Graduated' },
  { id: 3, name: 'Peter Smith', status: 'Active' },
];

describe('Student Utility Functions', () => {
  it('calculates student statistics correctly', () => {
    const result = getStudentStats(students);

    expect(result).toEqual({
      total: 3,
      active: 2,
      graduated: 1,
    });
  });

  it('searches students by name', () => {
    const result = searchStudents(students, 'mary');

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Mary James');
  });

  it('returns all students when search is empty', () => {
    const result = searchStudents(students, '');

    expect(result).toHaveLength(3);
  });
});
