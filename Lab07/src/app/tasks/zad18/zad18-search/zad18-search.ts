import { Component, inject } from '@angular/core';
import { Zad18ContactService } from '../zad18-contact.service';

@Component({
  selector: 'app-zad18-search',
  imports: [],
  templateUrl: './zad18-search.html',
  styleUrl: './zad18-search.css'
})
export class Zad18Search {
  // zadanie18
  protected contactService = inject(Zad18ContactService);

  protected change(ev: Event) {
    const str = (ev.target as HTMLInputElement).value;
    this.contactService.filterContactsByLastName(str);
  }
}