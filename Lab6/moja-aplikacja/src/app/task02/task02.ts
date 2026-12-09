import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-task02',
  imports: [],
  templateUrl: './task02.html',
  styleUrl: './task02.css',
})
export class Task02 {
  protected readonly cssClass = signal('');

  protected setClass(name: string) {
    this.cssClass.set(name);
  }
}
