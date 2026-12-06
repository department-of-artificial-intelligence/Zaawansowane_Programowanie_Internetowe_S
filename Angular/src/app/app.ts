import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Zadanie1 } from './zadanie1/zadanie1';

@Component({
  imports: [Zadanie1],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
