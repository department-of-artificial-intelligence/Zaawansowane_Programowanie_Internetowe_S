import { Component, output } from '@angular/core';

@Component({
  selector: 'app-pytanie',
  imports: [],
  template: `
    <div class="card">
      <div class="card-body">
        <p>Czy chcesz dalej uczyć się frameworka Angular?</p>
        <button class="btn btn-success me-2" (click)="odpowiedz.emit(true)">Tak</button>
        <button class="btn btn-outline-danger" (click)="odpowiedz.emit(false)">Nie</button>
      </div>
    </div>
  `,
})
export class Pytanie {
  // jedno zdarzenie z odpowiedzią true/false zamiast dwóch osobnych
  odpowiedz = output<boolean>();
}
