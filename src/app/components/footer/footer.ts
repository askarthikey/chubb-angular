import { Component } from '@angular/core';
import { Userdata } from '../../services/userdata';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  studentName = 'Rohan';
  isDisabled = true;
  imageURL =
    'https://media.easy-peasy.ai/4e600a82-8aac-4abb-95cd-f87cc9125a0f/18ea5802-d34e-4fbb-91e2-99baebb2eac9_medium.webp';
  buttonText = 'View Students';
  students: any[] = [];
  constructor(private sc: Userdata) {
    this.students = this.sc.getStudents();
  }
  showMarks = true;
  toggleMarks() {
    this.showMarks = !this.showMarks;
  }
  getResult(marks: number): string {
    return marks >= 40 ? 'PASS' : 'FAIL';
  }
  getGrades(marks: number): string {
    if (marks >= 90) {
      return 'A+';
    } else if (marks >= 75) {
      return 'A';
    } else if (marks >= 60) {
      return 'B';
    } else if (marks >= 40) {
      return 'C';
    } else {
      return 'FAIL';
    }
  }
}