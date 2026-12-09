import { Component, inject, signal, viewChild } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { Router } from '@angular/router';
import { Link } from '../../links';
import { PagesService } from '../pages.service';
import { ConfirmDialog } from '../../zadanie4/confirm-dialog/confirm-dialog';

// Formularz dodawania strony – /zadanie2/add
// Zadanie 7: opuszczenie trasy z niezapisanymi zmianami pilnuje canLeaveGuard (zadania/zadanie7),
// który woła publiczne metody shouldDialogBeShown() i showDialog().
@Component({
  selector: 'app-z2-page-form',
  imports: [FormsModule, ConfirmDialog],
  templateUrl: './page-form.html',
  styleUrl: './page-form.css',
})
export class PageForm {
  private readonly pagesService = inject(PagesService);
  private readonly router = inject(Router);
  protected readonly form = viewChild(NgForm);
  protected formData: Link = { name: '', url: '', description: '' };

  protected readonly isModalShown = signal(false);
  // po zapisaniu nie pytamy o potwierdzenie wyjścia
  private isSubmitted = false;
  // funkcja rozwiązująca obietnicę zwróconą guardowi przez showDialog()
  private dialogResolve?: (result: boolean) => void;

  protected showError(field: NgModel): boolean {
    return !!field.invalid && (!!field.dirty || !!field.touched || !!this.form()?.submitted);
  }

  protected save() {
    if (this.form()?.invalid) {
      return;
    }
    this.pagesService.add({ ...this.formData });
    this.isSubmitted = true;
    this.router.navigateByUrl('/zadanie2/pages');
  }

  // Anuluj tylko rozpoczyna przejście – o oknie dialogowym decyduje guard
  protected cancel() {
    this.router.navigateByUrl('/zadanie2/pages');
  }

  // metody publiczne – wywołuje je guard, a nie widok komponentu
  shouldDialogBeShown(): boolean {
    return !this.isSubmitted && !!this.form()?.dirty;
  }

  showDialog(): Promise<boolean> {
    this.isModalShown.set(true);
    return new Promise<boolean>(resolve => (this.dialogResolve = resolve));
  }

  protected dialogDecided(confirmed: boolean) {
    this.isModalShown.set(false);
    this.dialogResolve?.(confirmed);
    this.dialogResolve = undefined;
  }
}
