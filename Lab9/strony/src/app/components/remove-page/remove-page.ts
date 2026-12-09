import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { PageService } from '../../services/page';

@Component({
  selector: 'app-remove-page',
  imports: [],
  templateUrl: './remove-page.html',
  styleUrl: './remove-page.css',
})
export class RemovePage {
  private router = inject(Router);
  private pageService = inject(PageService);

  id = input.required<string>();
  protected page = computed(() => this.pageService.findById(Number(this.id())));

  protected confirm() {
    const p = this.page();
    if (p) this.pageService.remove(p.id);
    this.router.navigateByUrl('/pages');
  }

  protected cancel() {
    this.router.navigateByUrl('/pages');
  }
}
