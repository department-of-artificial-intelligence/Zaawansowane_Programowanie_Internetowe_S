import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-task03',
  imports: [],
  templateUrl: './task03.html',
  styleUrl: './task03.css',
})
export class Task03 {
  protected readonly classes = signal({ 'large': false, 'green-strike': false });

  protected enlarge() {
    this.classes.update(c => ({ ...c, 'large': true }));
  }

  protected strike() {
    this.classes.update(c => ({ ...c, 'green-strike': true }));
  }
}
