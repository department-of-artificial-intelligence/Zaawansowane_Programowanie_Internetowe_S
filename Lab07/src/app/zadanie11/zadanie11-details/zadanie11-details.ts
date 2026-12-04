import { Component, input } from '@angular/core';
import type { FavoriteLink } from '../zadanie11';

@Component({
  selector: 'app-zadanie11-details',
  imports: [],
  templateUrl: './zadanie11-details.html',
  styleUrl: './zadanie11-details.css',
})
export class Zadanie11Details {
  link = input.required<FavoriteLink>();
}
