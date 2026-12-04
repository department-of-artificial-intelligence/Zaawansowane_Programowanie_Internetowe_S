import { Component, input } from '@angular/core';
import type { FavoriteLink } from '../../services/zadanie16-links';

@Component({
  selector: 'app-zadanie16-details',
  imports: [],
  templateUrl: './zadanie16-details.html',
  styleUrl: './zadanie16-details.css',
})
export class Zadanie16Details {
  link = input.required<FavoriteLink>();
}
