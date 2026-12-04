import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Zadanie12Details } from './zadanie12-details/zadanie12-details';
import { Zadanie12Confirm } from './zadanie12-confirm/zadanie12-confirm';

export interface FavoriteLink {
  id: number;
  name: string;
  url: string;
  description: string;
}

@Component({
  selector: 'app-zadanie12',
  imports: [FormsModule, Zadanie12Details, Zadanie12Confirm],
  templateUrl: './zadanie12.html',
  styleUrl: './zadanie12.css',
})
export class Zadanie12 {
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
  protected readonly editingLinkId = signal<number | null>(null);

  protected formModel = {
    name: '',
    url: '',
    description: '',
  };

  protected selectLink(link: FavoriteLink, event: MouseEvent): void {
    event.preventDefault();
    this.linkToDelete.set(undefined);
    this.selectedLink.set(link);
  }

  protected startEdit(link: FavoriteLink, event: MouseEvent, form: NgForm): void {
    event.stopPropagation();
    this.editingLinkId.set(link.id);
    form.resetForm({
      name: link.name,
      url: link.url,
      description: link.description,
    });
  }

  protected requestDelete(link: FavoriteLink, event: MouseEvent): void {
    event.stopPropagation();
    this.selectedLink.set(undefined);
    this.linkToDelete.set(link);
  }

  protected handleDeleteConfirmation(confirmed: boolean, form: NgForm): void {
    const target = this.linkToDelete();
    if (confirmed && target) {
      this.links.update((list) => list.filter((item) => item.id !== target.id));
      if (this.editingLinkId() === target.id) {
        this.resetForm(form);
      }
    }
    this.linkToDelete.set(undefined);
  }

  protected saveLink(form: NgForm): void {
    if (form.invalid) {
      Object.keys(form.controls).forEach((key) => {
        form.controls[key].markAsDirty();
      });
      return;
    }

    const editedId = this.editingLinkId();
    const trimmedName = this.formModel.name.trim();
    const trimmedUrl = this.formModel.url.trim();
    const trimmedDescription = this.formModel.description.trim();

    if (editedId !== null) {
      const updatedLink: FavoriteLink = {
        id: editedId,
        name: trimmedName,
        url: trimmedUrl,
        description: trimmedDescription,
      };

      this.links.update((list) =>
        list.map((item) => (item.id === editedId ? updatedLink : item))
      );

      if (this.selectedLink()?.id === editedId) {
        this.selectedLink.set(updatedLink);
      }
    } else {
      const nextId =
        this.links().length > 0
          ? Math.max(...this.links().map((item) => item.id)) + 1
          : 1;

      const createdLink: FavoriteLink = {
        id: nextId,
        name: trimmedName,
        url: trimmedUrl,
        description: trimmedDescription,
      };

      this.links.update((list) => [...list, createdLink]);
    }

    this.resetForm(form);
  }

  protected cancelForm(form: NgForm): void {
    this.resetForm(form);
  }

  private resetForm(form: NgForm): void {
    this.editingLinkId.set(null);
    form.resetForm({
      name: '',
      url: '',
      description: '',
    });
  }
}
