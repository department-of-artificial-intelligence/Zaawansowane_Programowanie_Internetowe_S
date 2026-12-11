// src/app/components/page-list/page-list.ts
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { PageService } from '../../services/page';

@Component({
  selector: 'app-page-list',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './page-list.html',
  styles: `.active-link { font-weight: bold; text-decoration: underline; }`
})
export class PageList {
  protected pageService = inject(PageService);
}