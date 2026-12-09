import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageService } from '../../services/page';

@Component({
  selector: 'app-page-details',
  imports: [RouterLink],
  templateUrl: './page-details.html',
  styleUrl: './page-details.css',
})
export class PageDetails {
  private pageService = inject(PageService);

  // Router sam wpisze tu wartość :id z adresu (zawsze jako tekst)
  id = input.required<string>();

  protected page = computed(() => this.pageService.findById(Number(this.id())));
}
