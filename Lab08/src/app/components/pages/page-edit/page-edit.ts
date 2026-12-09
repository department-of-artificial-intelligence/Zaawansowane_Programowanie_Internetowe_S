import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Pages } from '../../../services/pages';

@Component({
  selector: 'app-page-edit',
  imports: [FormsModule],
  templateUrl: './page-edit.html',
  styleUrl: './page-edit.css',
})
export class PageEdit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly pagesService = inject(Pages);

  private readonly paramMap = toSignal(this.route.paramMap);

  protected readonly page = computed(() => {
    const rawId = this.paramMap()?.get('id');
    const id = Number(rawId);
    return Number.isNaN(id) ? undefined : this.pagesService.findById(id);
  });

  protected formModel = {
    name: '',
    url: '',
    description: '',
  };

  constructor() {
    effect(() => {
      const current = this.page();
      if (current) {
        this.formModel = {
          name: current.name,
          url: current.url,
          description: current.description,
        };
      }
    });
  }

  protected saveChanges(form: NgForm, id: number): void {
    if (form.invalid) {
      Object.keys(form.controls).forEach((key) => {
        form.controls[key].markAsDirty();
      });
      return;
    }

    this.pagesService.updatePage({
      id,
      name: this.formModel.name.trim(),
      url: this.formModel.url.trim(),
      description: this.formModel.description.trim(),
    });

    this.router.navigate(['/pages', id, 'details']);
  }

  protected cancel(): void {
    this.router.navigateByUrl('/pages');
  }
}
