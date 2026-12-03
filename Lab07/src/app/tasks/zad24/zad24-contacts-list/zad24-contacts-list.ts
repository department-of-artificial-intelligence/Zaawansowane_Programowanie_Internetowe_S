import { Component, OnInit, signal } from '@angular/core';

// zadanie24
export interface ContactItem {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  sex: 'Male' | 'Female';
}

@Component({
  selector: 'app-zad24-contacts-list',
  imports: [],
  templateUrl: './zad24-contacts-list.html',
  styleUrl: './zad24-contacts-list.css'
})
export class Zad24ContactsList implements OnInit {
  // zadanie24
  protected contacts = signal<ContactItem[]>([]);
  protected isLoading = signal(true);

  ngOnInit(): void {
    this.loadContacts();
  }

  protected loadContacts(): void {
    this.isLoading.set(true);
    this.contacts.set([]);

    setTimeout(() => {
      this.contacts.set([
        {
          id: 1,
          firstName: 'Ala',
          lastName: 'Kot',
          email: 'ala.kot@przyklad.pl',
          sex: 'Female'
        },
        {
          id: 2,
          firstName: 'Tomasz',
          lastName: 'Nowak',
          email: 'tomasz.nowak@przyklad.pl',
          sex: 'Male'
        },
        {
          id: 3,
          firstName: 'Cezary',
          lastName: 'Adamski',
          email: 'cezary.adamski@przyklad.pl',
          sex: 'Male'
        }
      ]);
      this.isLoading.set(false);
    }, 1000);
  }
}