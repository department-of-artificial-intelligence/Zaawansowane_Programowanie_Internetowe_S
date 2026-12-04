import { Component } from '@angular/core';
import { Zadanie15Controls } from './zadanie15-controls/zadanie15-controls';
import { Zadanie15Display } from './zadanie15-display/zadanie15-display';

@Component({
  selector: 'app-zadanie15',
  imports: [Zadanie15Controls, Zadanie15Display],
  templateUrl: './zadanie15.html',
  styleUrl: './zadanie15.css',
})
export class Zadanie15 { }
