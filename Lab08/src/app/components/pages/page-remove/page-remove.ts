import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { Pages } from '../../../services/pages';

@Component({
  selector: 'app-page-remove',
  imports: [],
  templateUrl: './page-remove.html',
  styleUrl: './page-remove.css',
})
export class PageRemove {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly pagesService = inject(Pages);

  private readonly paramMap = toSignal(this.route.paramMap);

  protected readonly page = computed(() => {
    const rawId = this.paramMap()?.get('id');
    const id = Number(rawId);
    return Number.isNaN(id) ? undefined : this.pagesService.findById(id);
  });

  protected confirmRemove(id: number): void {
    this.pagesService.removePage(id);
    this.router.navigateByUrl('/pages');
  }

  protected cancel(): void {
    this.router.navigateByUrl('/pages');
  }
}
