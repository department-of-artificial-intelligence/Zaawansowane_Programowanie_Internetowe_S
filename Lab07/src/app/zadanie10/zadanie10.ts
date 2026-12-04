import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Zadanie10Details } from './zadanie10-details/zadanie10-details';
import { Zadanie10Confirm } from './zadanie10-confirm/zadanie10-confirm';

export interface FavoriteLink {
  id: number;
  name: string;
  url: string;
  description: string;
}

@Component({
  selector: 'app-zadanie10',
  imports: [FormsModule, Zadanie10Details, Zadanie10Confirm],
  templateUrl: './zadanie10.html',
  styleUrl: './zadanie10.css',
})
export class Zadanie10 {
  protected readonly links = signal<FavoriteLink[]>([
    {
      id: 1,
      name: 'Dokumentacja Angular',
      url: 'https://angular.dev',
      description: 'Oficjalne przewodniki, dokumentacja API oraz interaktywne samouczki frameworka Angular.',
    },
    {
      id: 2,
      name: 'TypeScript Handbook',
      url: 'https://www.typescriptlang.org',
      description: 'Kompletny podręcznik języka TypeScript opisujący system typów, interfejsy oraz typy generyczne.',
    },
    {
      id: 3,
      name: 'Dokumentacja RxJS',
      url: 'https://rxjs.dev',
      description: 'Dokumentacja biblioteki programowania reaktywnego z opisem strumieni Observable i operatorów.',
    },
    {
      id: 4,
      name: 'MDN Web Docs',
      url: 'https://developer.mozilla.org',
      description: 'Baza wiedzy o standardach sieciowych HTML, CSS oraz JavaScript prowadzona przez organizację Mozilla.',
    },
  ]);

  protected readonly selectedLink = signal<FavoriteLink | undefined>(undefined);
  protected readonly linkToDelete = signal<FavoriteLink | undefined>(undefined);

  protected newLink = {
    name: '',
    url: '',
    description: '',
  };

  protected selectLink(link: FavoriteLink, event: MouseEvent): void {
    event.preventDefault();
    this.linkToDelete.set(undefined);
    this.selectedLink.set(link);
  }

  protected requestDelete(link: FavoriteLink, event: MouseEvent): void {
    event.stopPropagation();
    this.selectedLink.set(undefined);
    this.linkToDelete.set(link);
  }

  protected handleDeleteConfirmation(confirmed: boolean): void {
    const target = this.linkToDelete();
    if (confirmed && target) {
      this.links.update((list) => list.filter((item) => item.id !== target.id));
    }
    this.linkToDelete.set(undefined);
  }

  protected saveLink(): void {
    const nextId =
      this.links().length > 0
        ? Math.max(...this.links().map((item) => item.id)) + 1
        : 1;

    const created: FavoriteLink = {
      id: nextId,
      name: this.newLink.name.trim(),
      url: this.newLink.url.trim(),
      description: this.newLink.description.trim(),
    };

    this.links.update((list) => [...list, created]);
    this.resetForm();
  }

  protected cancelForm(): void {
    this.resetForm();
  }

  private resetForm(): void {
    this.newLink = {
      name: '',
      url: '',
      description: '',
    };
  }
}
