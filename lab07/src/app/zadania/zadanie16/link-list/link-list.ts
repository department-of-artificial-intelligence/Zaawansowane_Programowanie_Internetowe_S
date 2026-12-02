import { Component, inject } from '@angular/core';
import { LinksService } from '../links.service';

@Component({
  selector: 'app-z16-link-list',
  templateUrl: './link-list.html',
  styleUrl: './link-list.css',
})
export class Z16LinkList {
  protected readonly linksService = inject(LinksService);
}
