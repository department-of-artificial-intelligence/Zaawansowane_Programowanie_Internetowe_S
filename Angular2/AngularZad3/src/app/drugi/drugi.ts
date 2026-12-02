import { Component, output } from '@angular/core';

@Component({
  selector: 'app-drugi',
  template: `
    <div class="komunikat">
      <p>Czy chcesz dalej uczyć się frameworka Angular?</p>
      <button (click)="odpowiedz.emit(true)">Tak</button>
      <button (click)="odpowiedz.emit(false)">Nie</button>
    </div>
  `,
  styles: [`
    .komunikat {
      margin-top: 16px;
      padding: 16px;
      border: 2px solid #3f51b5;
      border-radius: 8px;
      background-color: #f0f4ff;
    }
    button {
      margin-right: 8px;
    }
  `]
})
export class Drugi {
  odpowiedz = output<boolean>();
}
