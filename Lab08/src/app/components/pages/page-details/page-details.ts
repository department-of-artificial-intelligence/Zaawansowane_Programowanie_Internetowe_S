import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Pages } from '../../../services/pages';

@Component({
  selector: 'app-page-details',
  imports: [RouterLink],
  templateUrl: './page-details.html',
  styleUrl: './page-details.css',
})
export class PageDetails {
  private readonly router = inject(Router);
  private readonly pagesService = inject(Pages);

  id = input.required<string>();

  protected readonly page = computed(() => {
    const numericId = Number(this.id());
    return Number.isNaN(numericId)
      ? undefined
      : this.pagesService.findById(numericId);
  });

  protected close(): void {
    this.router.navigateByUrl('/pages');
  }
}
