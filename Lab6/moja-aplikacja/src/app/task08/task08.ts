import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-task08',
  imports: [],
  templateUrl: './task08.html',
})
export class Task08 {
  protected readonly value = signal(0);

  protected change(difference: number) {
    this.value.update(v => v + difference);
  }
}
