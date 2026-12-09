
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Strona } from '../strona';

@Component({
  selector: 'app-szczegoly',
  standalone: true,
  templateUrl: './szczegoly.html',
  styleUrl: './szczegoly.css'
})
export class Szczegoly {

  @Input() strona!: Strona;

  @Output() powrot = new EventEmitter<void>();
  @Output() usun = new EventEmitter<void>();
  @Output() edytuj = new EventEmitter<void>();

}
