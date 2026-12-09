import { Component, inject, signal, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { PageService } from '../../services/page';

@Component({
  selector: 'app-add-page',
  imports: [FormsModule],
  templateUrl: './add-page.html',
  styleUrl: './add-page.css',
})
export class AddPage {
  private pageService = inject(PageService);
  private router = inject(Router);

  protected page = { title: '', url: '', description: '' };

  // Dostęp do formularza z szablonu (#form)
  private form = viewChild.required<NgForm>('form');

  protected isModalShown = signal(false);
  private isSubmitted = false;
  private dialogResolve?: (result: boolean) => void;

  protected submit(form: NgForm) {
    if (form.invalid) return;
    this.pageService.add({ ...this.page });
    this.isSubmitted = true;           // zapisane – guard nie zapyta
    this.close();
  }

  // Tylko zmieniamy trasę. O dialog zadba guard.
  protected close() {
    this.router.navigateByUrl('/pages');
  }

  // --- metody wołane przez guard (muszą być publiczne) ---
  shouldDialogBeShown(): boolean {
    return !this.isSubmitted && !!this.form().dirty;
  }

  showDialog(): Promise<boolean> {
    this.isModalShown.set(true);
    return new Promise<boolean>(resolve => this.dialogResolve = resolve);
  }

  // --- przyciski w oknie dialogowym ---
  protected cancelClose() {
    this.isModalShown.set(false);
    this.dialogResolve?.(false);       // zostajemy na formularzu
  }

  protected confirmClose() {
    this.isModalShown.set(false);
    this.dialogResolve?.(true);        // wychodzimy
  }
}
