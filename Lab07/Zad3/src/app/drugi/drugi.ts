
import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-drugi',
  standalone: true,
  templateUrl: './drugi.html',
  styleUrl: './drugi.css'
})
export class Drugi {

  @Output() odpowiedz = new EventEmitter<boolean>();

  kliknijTak() {
    this.odpowiedz.emit(true);
  }

  kliknijNie() {
    this.odpowiedz.emit(false);
  }

}
