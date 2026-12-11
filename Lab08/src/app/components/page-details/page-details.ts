import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { PageService } from '../../services/page';

@Component({
  selector: 'app-page-details',
  imports: [RouterLink],
  templateUrl: './page-details.html'
})
export class PageDetails {
  private pageService = inject(PageService);
  private router = inject(Router);

  // Odczyt parametru :id z adresu URL jako sygnał wejściowy
  id = input.required<string>();

  // Automatyczne przeliczenie obiektu strony przy każdej zmianie :id w URL
  protected page = computed(() =>
    this.pageService.findById(Number(this.id()))
  );

  protected back() {
    this.router.navigateByUrl('/pages');
  }
}