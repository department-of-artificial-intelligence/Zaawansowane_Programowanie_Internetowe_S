import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-zadanie8',
  imports: [FormsModule],
  templateUrl: './zadanie8.html',
  styleUrl: './zadanie8.css',
})
export class Zadanie8 {
  // [(ngModel)] wymaga zwykłej właściwości, nie signala
  protected text = '';
}
