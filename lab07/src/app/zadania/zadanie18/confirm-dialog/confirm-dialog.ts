import { Component, input, output } from '@angular/core';

// Okno modalne z pytaniem Tak/Nie – używane przy usuwaniu kontaktu i przy zamykaniu formularza
@Component({
  selector: 'app-confirm-dialog',
  template: `
    <div class="backdrop">
      <div class="dialog" role="dialog" aria-modal="true">
        <header>{{ title() }}</header>
        <p>{{ message() }}</p>
        <footer>
          <button type="button" (click)="decided.emit(false)">Nie</button>
          <button type="button" class="primary" (click)="decided.emit(true)">Tak</button>
        </footer>
      </div>
    </div>
  `,
  styles: `
    .backdrop { position: fixed; inset: 0; background: rgba(0,0,0,.4); display: flex; align-items: flex-start; justify-content: center; padding-top: 80px; z-index: 1000; }
    .dialog { background: #fff7d6; border-radius: 8px; width: min(420px, 90vw); box-shadow: 0 8px 24px rgba(0,0,0,.3); overflow: hidden; }
    header { background: #f5c518; padding: 8px 12px; font-weight: bold; }
    p { padding: 12px; }
    footer { display: flex; justify-content: flex-end; padding: 0 12px 10px; }
    .primary { background: #2563eb; color: white; border-color: #2563eb; }
  `,
})
export class ConfirmDialog {
  readonly title = input('Potwierdzenie');
  readonly message = input.required<string>();
  readonly decided = output<boolean>();
}
