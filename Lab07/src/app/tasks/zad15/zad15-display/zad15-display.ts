import { Component, inject } from '@angular/core';
import { Zad15StateService } from '../zad15-state.service';

@Component({
  selector: 'app-zad15-display',
  imports: [],
  templateUrl: './zad15-display.html',
  styleUrl: './zad15-display.css'
})
export class Zad15Display {
  // zadanie15
  protected stateService = inject(Zad15StateService);
}