import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-drugi',
  standalone: true,
  templateUrl: './drugi.html',
  styleUrl: './drugi.css'
})
export class Drugi {

  @Output() ukryj = new EventEmitter<void>();

  wroc() {
    this.ukryj.emit();
  }

}