import { Component, inject, signal, viewChild } from '@angular/core';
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

  protected readonly form = viewChild.required(NgForm);
  protected readonly isModalShown = signal(false);

  private dialogResolve?: (result: boolean) => void;
  private isSubmitted = false;

  protected formModel = {
    name: '',
    url: '',
    description: '',
  };

  shouldDialogBeShown(): boolean {
    return !this.isSubmitted && Boolean(this.form().dirty);
  }

  showDialog(): Promise<boolean> {
    this.isModalShown.set(true);
    return new Promise<boolean>((resolve) => {
      this.dialogResolve = resolve;
    });
  }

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

    this.isSubmitted = true;
    this.router.navigateByUrl('/pages');
  }

  protected cancel(): void {
    this.router.navigateByUrl('/pages');
  }

  protected confirmClose(): void {
    this.isModalShown.set(false);
    this.dialogResolve?.(true);
  }

  protected cancelClose(): void {
    this.isModalShown.set(false);
    this.dialogResolve?.(false);
  }
}
