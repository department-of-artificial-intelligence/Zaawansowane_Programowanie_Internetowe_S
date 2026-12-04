import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { type FavoriteLink, Zadanie16Links } from '../services/zadanie16-links';
import { Zadanie16Details } from './zadanie16-details/zadanie16-details';
import { Zadanie16Confirm } from './zadanie16-confirm/zadanie16-confirm';

@Component({
  selector: 'app-zadanie16',
  imports: [FormsModule, Zadanie16Details, Zadanie16Confirm],
  templateUrl: './zadanie16.html',
  styleUrl: './zadanie16.css',
})
export class Zadanie16 {
  protected readonly linksService = inject(Zadanie16Links);

  protected readonly selectedLinkId = signal<number | null>(null);
  protected readonly linkToDelete = signal<FavoriteLink | undefined>(undefined);
  protected readonly editingLinkId = signal<number | null>(null);

  protected readonly selectedLink = computed(() => {
    const id = this.selectedLinkId();
    return id !== null
      ? this.linksService.links().find((item) => item.id === id)
      : undefined;
  });

  protected formModel = {
    name: '',
    url: '',
    description: '',
  };

  protected selectLink(link: FavoriteLink, event: MouseEvent): void {
    event.preventDefault();
    this.linkToDelete.set(undefined);
    this.selectedLinkId.set(link.id);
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
    this.selectedLinkId.set(null);
    this.linkToDelete.set(link);
  }

  protected onConfirmClosed(form: NgForm): void {
    const editedId = this.editingLinkId();
    if (
      editedId !== null &&
      !this.linksService.links().some((item) => item.id === editedId)
    ) {
      this.resetForm(form);
    }
    this.linkToDelete.set(undefined);
  }

  protected saveLink(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    const editedId = this.editingLinkId();
    const payload = {
      name: this.formModel.name.trim(),
      url: this.formModel.url.trim(),
      description: this.formModel.description.trim(),
    };

    if (editedId !== null) {
      this.linksService.updateLink({
        id: editedId,
        ...payload,
      });
    } else {
      this.linksService.addLink(payload);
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
