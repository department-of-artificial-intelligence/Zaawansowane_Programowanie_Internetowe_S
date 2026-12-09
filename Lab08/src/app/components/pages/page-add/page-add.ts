import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { Pages } from '../../../services/pages';

@Component({
  selector: 'app-page-add',
  imports: [FormsModule],
  templateUrl: './page-add.html',
  styleUrl: './page-add.css',
})
export class PageAdd {
  private readonly pagesService = inject(Pages);
  private readonly router = inject(Router);

  protected formModel = {
    name: '',
    url: '',
    description: '',
  };

  protected savePage(form: NgForm): void {
    if (form.invalid) {
      Object.keys(form.controls).forEach((key) => {
        form.controls[key].markAsDirty();
      });
      return;
    }

    this.pagesService.addPage({
      name: this.formModel.name.trim(),
      url: this.formModel.url.trim(),
      description: this.formModel.description.trim(),
    });

    this.router.navigateByUrl('/pages');
  }

  protected cancel(): void {
    this.router.navigateByUrl('/pages');
  }
}
