import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { PageService } from '../../services/page';

@Component({
  selector: 'app-page-list',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './page-list.html',
  styleUrl: './page-list.css',
})
export class PageList {
  protected pageService = inject(PageService);
  private router = inject(Router);

  // Router sam wpisze tu ?q=... z adresu (gdy brak – undefined)
  q = input<string>();

  // Lista po filtrowaniu
  protected filtered = computed(() =>
    this.pageService.pages().filter(p =>
      p.title.toLowerCase().includes((this.q() ?? '').toLowerCase())));

  // Wpisanie tekstu zmienia adres, np. /pages?q=ang
  protected search(text: string) {
    this.router.navigate([], {
      queryParams: { q: text || null },   // null = usuń parametr z adresu
      queryParamsHandling: 'merge',
    });
  }
}
