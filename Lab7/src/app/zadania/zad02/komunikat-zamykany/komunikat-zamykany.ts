import { Component, output } from '@angular/core';

// Drugi komponent nie ukrywa się sam - wysyła do rodzica żądanie ukrycia (output)
@Component({
  selector: 'app-komunikat-zamykany',
  imports: [],
  template: `
    <div class="alert alert-success d-flex justify-content-between align-items-center">
      <span>Witaj! To jest drugi komponent.</span>
      <button class="btn btn-sm btn-outline-success" (click)="ukryj()">Ukryj</button>
    </div>
  `,
})
export class KomunikatZamykany {
  zamknij = output<void>();

  protected ukryj() {
    this.zamknij.emit();
  }
}
