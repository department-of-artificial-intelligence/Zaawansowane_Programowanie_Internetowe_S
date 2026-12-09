import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageService, PageItem } from '../services/page';

@Component({
  selector: 'app-page-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './page-list.html',
  styleUrl: './page-list.css'
})
export class PageList {
  private pageService = inject(PageService);
  pages: PageItem[] = this.pageService.getPages();
}
