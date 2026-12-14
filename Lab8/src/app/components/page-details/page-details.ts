import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { PageService } from '../../services/page.service';

@Component({
  selector: 'app-page-details',
  imports: [],
  templateUrl: './page-details.html'
})
export class PageDetails {
  private pageService = inject(PageService);
  private router = inject(Router);

  id = input.required<string>();
  protected page = computed(() => this.pageService.findById(Number(this.id())));

  protected back() {
    this.router.navigateByUrl('/pages');
  }
}