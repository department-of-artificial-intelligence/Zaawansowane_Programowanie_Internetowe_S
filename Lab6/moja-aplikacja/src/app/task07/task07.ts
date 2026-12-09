import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-task07',
  imports: [],
  templateUrl: './task07.html',
})
export class Task07 {
  protected readonly value = signal(0);

  protected change(difference: number) {
    this.value.update(v => v + difference);
  }
}
