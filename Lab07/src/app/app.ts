import { Component } from '@angular/core';
import { Zadanie1 } from './zadanie1/zadanie1';
import { Zadanie2 } from './zadanie2/zadanie2';
import { Zadanie3 } from './zadanie3/zadanie3';
import { Zadanie4 } from './zadanie4/zadanie4';
import { Zadanie5 } from './zadanie5/zadanie5';

@Component({
  selector: 'app-root',
  imports: [Zadanie1, Zadanie2, Zadanie3, Zadanie4, Zadanie5],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App { }
