import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Contacts } from '../../../services/contacts';

@Component({
  selector: 'app-contact-list',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './contact-list.html',
  styleUrl: './contact-list.css',
})
export class ContactList {
  protected readonly contactsService = inject(Contacts);
}
