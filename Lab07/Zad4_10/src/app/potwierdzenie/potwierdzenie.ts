
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-potwierdzenie',
  standalone: true,
  templateUrl: './potwierdzenie.html',
  styleUrl: './potwierdzenie.css'
})
export class Potwierdzenie {

  @Input() nazwa: string = '';

  @Output() potwierdz = new EventEmitter<void>();
  @Output() anuluj = new EventEmitter<void>();

}
