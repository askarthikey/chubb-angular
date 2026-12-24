import { Injectable } from '@angular/core';

export interface StudentRecord {
  id: number;
  name: string;
  course: string;
  marks: number;
  attendance: number;
  active: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  students: StudentRecord[] = [
    { id: 1, name: 'Rahul', course: 'Angular', marks: 85, attendance: 90, active: true },
    { id: 2, name: 'Priya', course: 'Java', marks: 35, attendance: 60, active: true },
    { id: 3, name: 'Amit', course: 'Python', marks: 65, attendance: 75, active: false },
    { id: 4, name: 'Sneha', course: 'SAP', marks: 90, attendance: 95, active: true },
    { id: 5, name: 'Karan', course: 'AI', marks: 95, attendance: 85, active: true },
  ];

  getStudents(): StudentRecord[] {
    return this.students;
  }

  /*
  getAllStudents(): StudentRecord[] {
    return this.students;
  }

  getCourses(): string[] {
    return [...new Set(this.students.map(student => student.course))];
  }

  getStudentsByCourse(course: string): StudentRecord[] {
    if (course === 'All') {
      return this.students;
    }
    return this.students.filter(student => student.course === course);
  }
  */
}

export { StudentService as Userdata };

