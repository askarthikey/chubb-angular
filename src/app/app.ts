import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Mainapp } from './components/mainapp/mainapp';
import { Student } from './components/student/student';
import { Products } from './components/products/products';
import { Employee } from './components/employee/employee';
import { CartComponent } from './components/cart-component/cart-component';
import { CourseManagement } from './components/course-management/course-management';

@Component({
  imports: [ Mainapp, Student,Products,Employee,CartComponent,CourseManagement],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Chubb');
  public username = signal("Apoorva")
  name = "Apoorvaaaaa"
}
