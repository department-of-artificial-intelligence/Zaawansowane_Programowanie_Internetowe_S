import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-drugi',
  standalone: true,
  templateUrl: './drugi.html',
  styleUrl: './drugi.css'
})
export class Drugi {
  @Output() wyborUzytkownika = new EventEmitter<boolean>();
  @Output() zadanieUkrycia = new EventEmitter<void>();

  odpowiedz(decyzja: boolean) {
    this.wyborUzytkownika.emit(decyzja);
  }

  ukryjMnie() {
    this.zadanieUkrycia.emit();
  }
}
