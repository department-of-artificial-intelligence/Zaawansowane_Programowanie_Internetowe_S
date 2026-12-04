import { Component, input } from '@angular/core';
import type { FavoriteLink } from '../zadanie6';

@Component({
  selector: 'app-zadanie6-details',
  imports: [],
  templateUrl: './zadanie6-details.html',
  styleUrl: './zadanie6-details.css',
})
export class Zadanie6Details {
  link = input.required<FavoriteLink>();
}
