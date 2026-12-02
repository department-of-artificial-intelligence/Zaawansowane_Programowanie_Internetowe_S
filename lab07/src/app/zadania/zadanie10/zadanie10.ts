import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { createLinks, Link } from '../links';

function createEmptyLink(): Link {
  return { name: '', url: '', description: '' };
}

// Lista ulubionych stron z formularzem dodawania (formularz w tym samym komponencie co lista)
@Component({
  selector: 'app-zadanie10',
  imports: [FormsModule],
  templateUrl: './zadanie10.html',
  styleUrl: './zadanie10.css',
})
export class Zadanie10 {
  protected readonly links = signal<Link[]>(createLinks());
  // dane formularza – zwykłe pole, bo [(ngModel)] nie działa z signalem
  protected newLink: Link = createEmptyLink();

  protected save(form: NgForm) {
    const link = { ...this.newLink };
    this.links.update(list => [...list, link]);
    this.clear(form);
  }

  protected clear(form: NgForm) {
    this.newLink = createEmptyLink();
    form.resetForm(this.newLink);
  }
}
