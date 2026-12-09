import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-task04',
  imports: [],
  templateUrl: './task04.html',
  styleUrl: './task04.css',
})
export class Task04 {
  protected readonly classes = signal({ 'large': false, 'green-strike': false });

  protected toggleLarge() {
    this.classes.update(c => ({ ...c, 'large': !c['large'] }));
  }

  protected toggleStrike() {
    this.classes.update(c => ({ ...c, 'green-strike': !c['green-strike'] }));
  }
}
