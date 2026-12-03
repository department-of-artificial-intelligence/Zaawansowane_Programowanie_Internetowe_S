import { Component, signal } from '@angular/core';
import { LinkItem, Zad10LinkForm } from '../zad10-link-form/zad10-link-form';

@Component({
  selector: 'app-zad10-links-list',
  imports: [Zad10LinkForm],
  templateUrl: './zad10-links-list.html',
  styleUrl: './zad10-links-list.css'
})
export class Zad10LinksList {
  // zadanie10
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

  protected addLink(newLink: Omit<LinkItem, 'id'>) {
    const nextId = this.links().length > 0
      ? Math.max(...this.links().map(l => l.id)) + 1
      : 1;

    this.links.update(list => [...list, { id: nextId, ...newLink }]);
  }
}