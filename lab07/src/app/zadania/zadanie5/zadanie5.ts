import { Component, signal } from '@angular/core';
import { createLinks, Link } from '../links';
import { Z5LinkDetails } from './link-details/link-details';
import { Z5DeleteConfirm } from './delete-confirm/delete-confirm';

@Component({
  selector: 'app-zadanie5',
  imports: [Z5LinkDetails, Z5DeleteConfirm],
  templateUrl: './zadanie5.html',
  styleUrl: './zadanie5.css',
})
export class Zadanie5 {
  protected readonly links = signal<Link[]>(createLinks());
  protected readonly selectedLink = signal<Link | undefined>(undefined);
  // strona czekająca na potwierdzenie usunięcia; gdy ustawiona, okno potwierdzenia zastępuje szczegóły
  protected readonly linkToDelete = signal<Link | undefined>(undefined);

  protected select(link: Link) {
    this.linkToDelete.set(undefined);
    this.selectedLink.set(link);
  }

  protected detailsClosed() {
    this.selectedLink.set(undefined);
  }

  protected askDelete(link: Link, event?: Event) {
    // przycisk leży wewnątrz <li> – nie chcemy przy okazji wybierać pozycji
    event?.stopPropagation();
    this.linkToDelete.set(link);
  }

  protected deleteDecided(confirmed: boolean) {
    const link = this.linkToDelete();
    if (confirmed && link) {
      this.links.update(list => list.filter(l => l !== link));
      if (this.selectedLink() === link) {
        this.selectedLink.set(undefined);
      }
    }
    this.linkToDelete.set(undefined);
  }
}
