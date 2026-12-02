import { Component, output } from '@angular/core';

@Component({
  selector: 'app-drugi',
  template: `
    <div class="komunikat">
      <p>dowolny komunikat</p>
      <button (click)="ukryjMnie.emit()">Ukryj ten komponent</button>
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
  `]
})
export class Drugi {
  ukryjMnie = output<void>();
}
