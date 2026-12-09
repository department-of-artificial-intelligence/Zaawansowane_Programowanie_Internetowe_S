import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PagesService } from '../pages.service';

// Wyświetlana pod adresami /zadanie2 oraz /zadanie2/pages
@Component({
  selector: 'app-z2-page-list',
  imports: [RouterLink],
  templateUrl: './page-list.html',
  styleUrl: './page-list.css',
})
export class PageList {
  protected readonly pagesService = inject(PagesService);
}
