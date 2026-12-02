import { Component, input } from '@angular/core';
import type { Photo } from '../zadanie4';

@Component({
  selector: 'app-zadanie4-photo',
  imports: [],
  templateUrl: './zadanie4-photo.html',
  styleUrl: './zadanie4-photo.css',
})
export class Zadanie4Photo {
  photo = input.required<Photo>();
}
