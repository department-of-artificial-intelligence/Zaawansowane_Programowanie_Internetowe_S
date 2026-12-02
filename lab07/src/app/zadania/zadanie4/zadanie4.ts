import { Component, signal } from '@angular/core';
import { createLinks, Link } from '../links';
import { Z4LinkDetails } from './link-details/link-details';

// Lista ulubionych stron (master) + szczegóły wybranej strony (details)
@Component({
  selector: 'app-zadanie4',
  imports: [Z4LinkDetails],
  templateUrl: './zadanie4.html',
  styleUrl: './zadanie4.css',
})
export class Zadanie4 {
  protected readonly links = createLinks();
  protected readonly selectedLink = signal<Link | undefined>(undefined);

  protected select(link: Link) {
    this.selectedLink.set(link);
  }

  protected detailsClosed() {
    this.selectedLink.set(undefined);
  }
}
