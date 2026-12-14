import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageService } from '../../services/page.service';

@Component({
  selector: 'app-page-list',
  imports: [RouterLink],
  templateUrl: './page-list.html'
})
export class PageList {
  protected pageService = inject(PageService);
}