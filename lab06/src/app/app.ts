import { Component } from '@angular/core';
import { Zadanie1 } from './zadania/zadanie1/zadanie1';
import { Zadanie2 } from './zadania/zadanie2/zadanie2';
import { Zadanie3 } from './zadania/zadanie3/zadanie3';
import { Zadanie4 } from './zadania/zadanie4/zadanie4';
import { Zadanie5 } from './zadania/zadanie5/zadanie5';
import { Zadanie6 } from './zadania/zadanie6/zadanie6';
import { Zadanie7 } from './zadania/zadanie7/zadanie7';
import { Zadanie8 } from './zadania/zadanie8/zadanie8';
import { Zadanie9 } from './zadania/zadanie9/zadanie9';
import { Zadanie10 } from './zadania/zadanie10/zadanie10';
import { Zadanie11 } from './zadania/zadanie11/zadanie11';
import { Zadanie12 } from './zadania/zadanie12/zadanie12';
import { Zadanie13 } from './zadania/zadanie13/zadanie13';

@Component({
  selector: 'app-root',
  imports: [
    Zadanie1, Zadanie2, Zadanie3, Zadanie4, Zadanie5,
    Zadanie6, Zadanie7, Zadanie8, Zadanie9, Zadanie10,
    Zadanie11, Zadanie12, Zadanie13,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
