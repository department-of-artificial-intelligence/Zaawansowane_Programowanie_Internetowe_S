import { Component, inject } from '@angular/core';
import { LinksService } from './links.service';
import { Z16LinkList } from './link-list/link-list';
import { Z16LinkForm } from './link-form/link-form';

// Lista i formularz to osobne komponenty – komunikują się tylko przez LinksService
@Component({
  selector: 'app-zadanie16',
  imports: [Z16LinkList, Z16LinkForm],
  template: `
    <p>Liczba stron: {{ linksService.count() }}</p>
    <app-z16-link-list />
    <app-z16-link-form />
  `,
})
export class Zadanie16 {
  protected readonly linksService = inject(LinksService);
}
