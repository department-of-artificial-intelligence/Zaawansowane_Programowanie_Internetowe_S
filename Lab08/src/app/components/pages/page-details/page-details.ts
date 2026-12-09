import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Pages } from '../../../services/pages';

@Component({
  selector: 'app-page-details',
  imports: [RouterLink],
  templateUrl: './page-details.html',
  styleUrl: './page-details.css',
})
export class PageDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly pagesService = inject(Pages);

  private readonly paramMap = toSignal(this.route.paramMap);

  protected readonly page = computed(() => {
    const rawId = this.paramMap()?.get('id');
    const id = Number(rawId);
    return Number.isNaN(id) ? undefined : this.pagesService.findById(id);
  });

  protected close(): void {
    this.router.navigateByUrl('/pages');
  }
}
