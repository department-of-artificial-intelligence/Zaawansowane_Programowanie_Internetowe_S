import { Component, input } from '@angular/core';
import type { Contact } from '../../services/zadanie18-contacts';

@Component({
  selector: 'app-zadanie18-details',
  imports: [],
  templateUrl: './zadanie18-details.html',
  styleUrl: './zadanie18-details.css',
})
export class Zadanie18Details {
  contact = input.required<Contact>();
}
