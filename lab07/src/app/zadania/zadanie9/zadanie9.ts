import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-zadanie9',
  imports: [FormsModule],
  templateUrl: './zadanie9.html',
  styleUrl: './zadanie9.css',
})
export class Zadanie9 {
  // oba pola są połączone dwukierunkowo z tą samą właściwością,
  // więc zmiana w jednym od razu pojawia się w drugim
  protected text = '';
}
