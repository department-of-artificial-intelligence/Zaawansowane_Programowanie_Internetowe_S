import { Component } from '@angular/core';
import { CounterService } from '../counter.service';
import { Z15Buttons } from './buttons/buttons';
import { Z15Display } from './display/display';

// Przyciski i wyświetlanie w dwóch osobnych komponentach.
// Usługa jest dostarczona tutaj, więc oba komponenty-dzieci dostają TĘ SAMĄ instancję
// i komunikują się wyłącznie przez nią (bez input/output).
@Component({
  selector: 'app-zadanie15',
  imports: [Z15Buttons, Z15Display],
  providers: [CounterService],
  template: `
    <app-z15-display />
    <app-z15-buttons />
  `,
})
export class Zadanie15 {}
