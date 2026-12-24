import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';

@Component({
  imports: [Header, Footer],
  selector: 'app-mainapp',
  styleUrl: './mainapp.css',
  templateUrl: './mainapp.html',
})
export class Mainapp {}
