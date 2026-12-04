import { Component, OnDestroy, OnInit, signal } from '@angular/core';

export interface Contact {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  sex: 'Female' | 'Male';
}

@Component({
  selector: 'app-contacts-list',
  imports: [],
  templateUrl: './contacts-list.html',
  styleUrl: './contacts-list.css',
})
export class ContactsList implements OnInit, OnDestroy {
  protected readonly contacts = signal<Contact[]>([]);
  protected readonly isLoading = signal(true);

  private loadingTimer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.loadContacts();
  }

  ngOnDestroy(): void {
    if (this.loadingTimer) {
      clearTimeout(this.loadingTimer);
    }
  }

  protected loadContacts(): void {
    if (this.loadingTimer) {
      clearTimeout(this.loadingTimer);
    }

    this.isLoading.set(true);
    this.contacts.set([]);

    this.loadingTimer = setTimeout(() => {
      this.contacts.set([
        {
          id: 1,
          firstName: 'Ala',
          lastName: 'Kot',
          email: 'ala.kot@przyklad.pl',
          sex: 'Female',
        },
        {
          id: 2,
          firstName: 'Tomasz',
          lastName: 'Nowak',
          email: 'tomasz.nowak@przyklad.pl',
          sex: 'Male',
        },
        {
          id: 3,
          firstName: 'Cezary',
          lastName: 'Adamski',
          email: 'cezary.adamski@przyklad.pl',
          sex: 'Male',
        },
      ]);
      this.isLoading.set(false);
    }, 1000);
  }
}
