import { Component, input } from '@angular/core';
import type { FavoriteLink } from '../zadanie10';

@Component({
  selector: 'app-zadanie10-details',
  imports: [],
  templateUrl: './zadanie10-details.html',
  styleUrl: './zadanie10-details.css',
})
export class Zadanie10Details {
  link = input.required<FavoriteLink>();
}
