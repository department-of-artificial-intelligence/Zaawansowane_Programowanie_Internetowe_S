import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { PageService } from '../../services/page.service';

@Component({
  selector: 'app-page-details',
  imports: [],
  templateUrl: './page-details.html',
  styleUrl: './page-details.css'
})
export class PageDetails {
  private router = inject(Router);
  protected pageService = inject(PageService);

  // Zadanie 5: parametr trasy :id trafia tutaj automatycznie
  // (dzieki withComponentInputBinding), bez ActivatedRoute
  id = input.required<string>();

  protected page = computed(() =>
    this.pageService.findById(Number(this.id())));

  protected close() {
    this.router.navigateByUrl("pages");
  }
}
