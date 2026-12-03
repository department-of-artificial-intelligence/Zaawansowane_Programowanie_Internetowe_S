import { Component, signal } from '@angular/core';
import { LinkItem, Zad12LinkForm } from '../zad12-link-form/zad12-link-form';

@Component({
  selector: 'app-zad12-links-list',
  imports: [Zad12LinkForm],
  templateUrl: './zad12-links-list.html',
  styleUrl: './zad12-links-list.css'
})
export class Zad12LinksList {
  // zadanie12
  protected links = signal<LinkItem[]>([
    {
      id: 1,
      name: 'Angular',
      url: 'https://angular.dev',
      description: 'Oficjalna dokumentacja frameworka Angular.'
    },
    {
      id: 2,
      name: 'Bootstrap',
      url: 'https://getbootstrap.com',
      description: 'Popularny framework CSS do tworzenia interfejsów.'
    }
  ]);

  protected editedLink = signal<LinkItem | undefined>(undefined);

  protected startEdit(link: LinkItem) {
    this.editedLink.set(link);
  }

  protected cancelEdit() {
    this.editedLink.set(undefined);
  }

  protected saveLink(data: Omit<LinkItem, 'id'> & { id?: number }) {
    if (data.id !== undefined) {
      this.links.update(list =>
        list.map(item => (item.id === data.id ? { ...item, ...data, id: data.id } : item))
      );
    } else {
      const nextId = this.links().length > 0
        ? Math.max(...this.links().map(l => l.id)) + 1
        : 1;
      this.links.update(list => [
        ...list,
        { id: nextId, name: data.name, url: data.url, description: data.description }
      ]);
    }
    this.editedLink.set(undefined);
  }
}