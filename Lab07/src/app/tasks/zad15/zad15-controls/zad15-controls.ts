import { Component, inject } from '@angular/core';
import { Zad15StateService } from '../zad15-state.service';

@Component({
  selector: 'app-zad15-controls',
  imports: [],
  templateUrl: './zad15-controls.html',
  styleUrl: './zad15-controls.css'
})
export class Zad15Controls {
  // zadanie15
  protected stateService = inject(Zad15StateService);

  protected onInput(event: Event) {
    const val = (event.target as HTMLInputElement).value;
    this.stateService.setValue(val);
  }
}