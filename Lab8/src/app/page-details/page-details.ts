import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PageService, PageItem } from '../services/page';

@Component({
  selector: 'app-page-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './page-details.html',
  styleUrl: './page-details.css'
})
export class PageDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private pageService = inject(PageService);

  page?: PageItem;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.page = this.pageService.getPageById(id);
  }
}
