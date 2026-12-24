import { Component } from '@angular/core';
import { StudentRecord, StudentService } from '../../services/userdata';

@Component({
  imports: [],
  selector: 'app-student',
  styleUrl: './student.css',
  templateUrl: './student.html',
})
export class Student {
  students: StudentRecord[] = [];
  visibleStudents: StudentRecord[] = [];
  showAttendance = true;

  constructor(private studentService: StudentService) {
    this.students = this.studentService.getStudents();
    this.showAllStudents();
  }

  toggleAttendance(): void {
    this.showAttendance = !this.showAttendance;
  }

  showPassedStudents(): void {
    this.visibleStudents = this.students.filter(student => student.marks >= 40);
  }

  showFailedStudents(): void {
    this.visibleStudents = this.students.filter(student => student.marks < 40);
  }

  showAllStudents(): void {
    this.visibleStudents = [...this.students];
  }
}
