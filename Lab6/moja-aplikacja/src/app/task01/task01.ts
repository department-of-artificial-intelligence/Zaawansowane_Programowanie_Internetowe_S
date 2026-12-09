import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-task01',
  imports: [],
  templateUrl: './task01.html',
})
export class Task01 {
  protected readonly fullName = signal('');

  protected showName() {
    this.fullName.set('Paweł Szczypior');
  }
}
