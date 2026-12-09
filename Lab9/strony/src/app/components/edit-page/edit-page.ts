import { Component, effect, inject, input } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { PageService } from '../../services/page';
import { Page } from '../../models/page';

@Component({
  selector: 'app-edit-page',
  imports: [FormsModule],
  templateUrl: './edit-page.html',
  styleUrl: './edit-page.css',
})
export class EditPage {
  private router = inject(Router);
  private pageService = inject(PageService);

  id = input.required<string>();

  // Kopia strony – edytujemy kopię, a nie oryginał
  protected page?: Page;

  constructor() {
    // Gdy zmieni się :id w adresie, wczytaj inną stronę
    effect(() => {
      const found = this.pageService.findById(Number(this.id()));
      this.page = found ? { ...found } : undefined;
    });
  }

  protected submit(form: NgForm) {
    if (form.invalid || !this.page) return;
    this.pageService.update(this.page);
    this.router.navigateByUrl('/pages');
  }

  protected close() {
    this.router.navigateByUrl('/pages');
  }
}
