
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-zdjecie',
  standalone: true,
  templateUrl: './zdjecie.html',
  styleUrl: './zdjecie.css'
})
export class Zdjecie {

  @Input() adres: string = '';
  @Input() numer: number = 0;
  @Input() liczbaZdjec: number = 0;

  @Output() nastepne = new EventEmitter<void>();
  @Output() poprzednie = new EventEmitter<void>();

}
