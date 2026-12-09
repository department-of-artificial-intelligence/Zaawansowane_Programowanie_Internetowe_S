
import { Component, signal } from '@angular/core';
import { Drugi } from './drugi/drugi';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Drugi],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  pokazDrugi = signal(false);

}
