import { Component } from '@angular/core';
import { Example } from './example/example';
import {MatToolbarModule} from '@angular/material/toolbar';
@Component({
  selector: 'app-root',
  imports: [Example, MatToolbarModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}