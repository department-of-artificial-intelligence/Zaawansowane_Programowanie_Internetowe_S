import { Component } from '@angular/core';
// Zadania 1–13 tymczasowo ukryte – aby je pokazać, odkomentuj importy i dodaj do "imports"
// import { Zadanie1 } from './zadania/zadanie1/zadanie1';
// import { Zadanie2 } from './zadania/zadanie2/zadanie2';
// import { Zadanie3 } from './zadania/zadanie3/zadanie3';
// import { Zadanie4 } from './zadania/zadanie4/zadanie4';
// import { Zadanie5 } from './zadania/zadanie5/zadanie5';
// import { Zadanie6 } from './zadania/zadanie6/zadanie6';
// import { Zadanie7 } from './zadania/zadanie7/zadanie7';
// import { Zadanie8 } from './zadania/zadanie8/zadanie8';
// import { Zadanie9 } from './zadania/zadanie9/zadanie9';
// import { Zadanie10 } from './zadania/zadanie10/zadanie10';
// import { Zadanie11 } from './zadania/zadanie11/zadanie11';
// import { Zadanie12 } from './zadania/zadanie12/zadanie12';
// import { Zadanie13 } from './zadania/zadanie13/zadanie13';
import { Zadanie14 } from './zadania/zadanie14/zadanie14';
import { Zadanie15 } from './zadania/zadanie15/zadanie15';
import { Zadanie16 } from './zadania/zadanie16/zadanie16';
import { Zadanie17 } from './zadania/zadanie17/zadanie17';
import { ContactsList } from './zadania/zadanie18/contacts-list/contacts-list';
import { Zadanie21 } from './zadania/zadanie21/zadanie21';
import { Zadanie23 } from './zadania/zadanie23/zadanie23';

@Component({
  selector: 'app-root',
  imports: [Zadanie14, Zadanie15, Zadanie16, Zadanie17, ContactsList, Zadanie21, Zadanie23],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
