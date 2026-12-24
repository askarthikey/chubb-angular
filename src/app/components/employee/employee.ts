import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
export class Employee {
  employees = [
  { id: 1, name: 'Amit', department: 'IT', salary: 50000, active: true },
  { id: 2, name: 'Priya', department: 'HR', salary: 40000, active: false },
  { id: 3, name: 'Rahul', department: 'IT', salary: 65000, active: true },
  { id: 4, name: 'Sneha', department: 'Finance', salary: 45000, active: true }
];

}
