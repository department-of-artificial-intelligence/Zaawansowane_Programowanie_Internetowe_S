// src/app/components/edit-page/edit-page.ts
import { Component, effect, inject, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PageService } from '../../services/page';

@Component({
  selector: 'app-edit-page',
  imports: [FormsModule],
  templateUrl: './edit-page.html'
})
export class EditPage {
  private pageService = inject(PageService);
  private router = inject(Router);

  id = input.required<string>();
  title = '';
  content = '';
  exists = false;

  constructor() {
    effect(() => {
      const page = this.pageService.findById(Number(this.id()));
      if (page) {
        this.exists = true;
        this.title = page.title;
        this.content = page.content;
      } else {
        this.exists = false;
      }
    });
  }

  save() {
    if (this.exists && this.title.trim()) {
      const pageId = Number(this.id());
      this.pageService.updatePage(pageId, this.title, this.content);
      this.router.navigateByUrl(`/pages/${pageId}/details`);
    }
  }

  cancel() {
    this.router.navigateByUrl(`/pages/${this.id()}/details`);
  }
}