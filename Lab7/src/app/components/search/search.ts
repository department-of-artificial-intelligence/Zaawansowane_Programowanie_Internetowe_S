import { Component, inject } from '@angular/core';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-search',
  imports: [],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  protected contactService = inject(ContactService);

  protected change(ev: Event) {
    const str = (ev.target as HTMLInputElement).value;
    this.contactService.filterContactsByLastName(str);
  }
}
