import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { PageService } from '../../services/page.service';

@Component({
  selector: 'app-page-list',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './page-list.html',
  styleUrl: './page-list.css'
})
export class PageList {
    protected pageService = inject(PageService);
}