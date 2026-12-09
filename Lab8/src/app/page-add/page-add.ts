import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PageService } from '../services/page';

@Component({
  selector: 'app-page-add',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './page-add.html',
  styleUrl: './page-add.css'
})
export class PageAdd {
  private pageService = inject(PageService);
  private router = inject(Router);

  title = '';
  slug = '';
  description = '';
  content = '';

  onSubmit(): void {
    if (!this.title.trim() || !this.slug.trim()) {
      return;
    }

    const formattedSlug = this.slug.startsWith('/') ? this.slug : `/${this.slug}`;

    this.pageService.addPage({
      title: this.title.trim(),
      slug: formattedSlug.trim(),
      description: this.description.trim(),
      content: this.content.trim()
    });

    this.router.navigate(['/pages']);
  }
}
