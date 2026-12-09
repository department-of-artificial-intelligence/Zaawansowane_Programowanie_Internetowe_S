import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PageService, PageItem } from '../services/page';

@Component({
  selector: 'app-page-remove',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './page-remove.html',
  styleUrl: './page-remove.css'
})
export class PageRemove implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private pageService = inject(PageService);

  page?: PageItem;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.page = this.pageService.getPageById(id);
  }

  confirmRemove(): void {
    if (!this.page) {
      return;
    }
    this.pageService.deletePage(this.page.id);
    this.router.navigate(['/pages']);
  }
}
