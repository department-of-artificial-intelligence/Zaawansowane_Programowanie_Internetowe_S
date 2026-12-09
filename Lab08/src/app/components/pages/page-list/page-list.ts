import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Pages } from '../../../services/pages';

@Component({
  selector: 'app-page-list',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './page-list.html',
  styleUrl: './page-list.css',
})
export class PageList {
  protected readonly pagesService = inject(Pages);
}
