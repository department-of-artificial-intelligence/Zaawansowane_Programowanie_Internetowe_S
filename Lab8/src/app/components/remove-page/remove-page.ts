import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { PageService } from '../../services/page.service';

@Component({
  selector: 'app-remove-page',
  imports: [],
  templateUrl: './remove-page.html'
})
export class RemovePage {
  private pageService = inject(PageService);
  private router = inject(Router);

  id = input.required<string>();
  protected page = computed(() => this.pageService.findById(Number(this.id())));

  protected confirmRemove() {
    this.pageService.removePage(Number(this.id()));
    this.router.navigateByUrl('/pages');
  }

  protected cancel() {
    this.router.navigateByUrl('/pages');
  }
}