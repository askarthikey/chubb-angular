import { Component } from '@angular/core';
import { Userdata } from '../../services/userdata';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/productService';

@Component({
  imports: [FormsModule],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  students: any[] = [];
  courses:string[]=[];
  products:any[]=[];
  categories: string[] = [];
  selectedCategory = 'All';
  selectedCourse: string = 'All';

  // constructor(private sc: Userdata) {
  //   this.students = this.sc.getStudents();
  //   this.courses = this.sc.getCourses();
  // }

  constructor(private pr:ProductService){
    this.products=this.pr.getproducts();
    this.categories = ['All', ...new Set(this.products.map(product => product.category))];
  }
  getProducts() {
    this.products = this.pr.getproducts();
  }
  getProductsByCategory(category: string) {
    this.products = this.pr.getProductsByCategory(category);
  }
  // getAngularStudents() {
  //   this.students = this.sc.getStudentsByCourse('Angular');
  // }
  // getAllStudents() {
  //   this.students = this.sc.getAllStudents();
  // }
  // filterStudentsByCourse() {
  //   this.students = this.sc.getStudentsByCourse(this.selectedCourse);
  }

