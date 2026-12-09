import { Component, inject } from '@angular/core';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-search',
  imports: [],
  templateUrl: './search.html',
})
export class Search {
  protected contactService = inject(ContactService);

  protected change(ev: Event) {
    let str = (ev.target as HTMLInputElement).value;
    this.contactService.filterContactsByLastName(str);
  }
}
