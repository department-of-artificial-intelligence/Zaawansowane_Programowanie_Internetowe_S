import { Component, inject, signal, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { PageService } from '../../services/page';

@Component({
  selector: 'app-add-page',
  imports: [FormsModule],
  templateUrl: './add-page.html'
})
export class AddPage {
  private pageService = inject(PageService);
  private router = inject(Router);

  private form = viewChild.required<NgForm>('pageForm');
  private dialogResolve?: (result: boolean) => void;

  title = '';
  content = '';
  isSubmitted = false;
  protected isModalShown = signal(false);

  save() {
    if (this.title.trim()) {
      this.pageService.addPage(this.title, this.content);
      this.isSubmitted = true;
      this.router.navigateByUrl('/pages');
    }
  }

  cancel() {
    // Nawigacja uruchomi canLeaveGuard, który sam otworzy okno dialogowe, jeśli formularz był edytowany
    this.router.navigateByUrl('/pages');
  }

  shouldDialogBeShown(): boolean {
    return !this.isSubmitted && !!this.form().dirty;
  }

  showDialog(): Promise<boolean> {
    this.isModalShown.set(true);
    return new Promise<boolean>(resolve => (this.dialogResolve = resolve));
  }

  protected confirmClose() {
    this.isModalShown.set(false);
    this.dialogResolve?.(true);
  }

  protected cancelClose() {
    this.isModalShown.set(false);
    this.dialogResolve?.(false);
  }
}