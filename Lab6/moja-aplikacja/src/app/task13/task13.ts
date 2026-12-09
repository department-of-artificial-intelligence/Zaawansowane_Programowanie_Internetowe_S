import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-task13',
  imports: [],
  templateUrl: './task13.html',
})
export class Task13 {
  protected readonly celsius = signal('');

  protected readonly result = computed(() => {
    const text = this.celsius().trim().replace(',', '.');
    if (text === '') {
      return '';
    }
    const value = Number(text);
    return Number.isFinite(value)
      ? `${Math.round((value * 9 / 5 + 32) * 100) / 100} °F`
      : 'Wprowadzona wartość nie jest liczbą';
  });

  protected onInput(event: Event) {
    this.celsius.set((event.target as HTMLInputElement).value);
  }
}
