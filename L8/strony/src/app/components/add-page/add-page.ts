import { Component, inject, signal, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { PageService } from '../../services/page.service';

@Component({
  selector: 'app-add-page',
  imports: [FormsModule],
  templateUrl: './add-page.html',
  styleUrl: './add-page.css'
})
export class AddPage {
  protected pageService = inject(PageService);
  private router = inject(Router);

  protected page = { title: "", url: "" };
  protected form = viewChild.required(NgForm);
  protected isModalShown = signal(false);

  // Zadanie 7: tu zapamietujemy funkcje resolve obietnicy
  private dialogResolve?: (result: boolean) => void;
  isSubmitted = false;

  protected submit(form: NgForm) {
    if (form.valid) {
      this.pageService.addPage(this.page.title, this.page.url);
      this.isSubmitted = true;
      this.close();
    }
    else {
      Object.keys(form.controls)
        .forEach(key => form.controls[key].markAsDirty());
    }
  }

  // tylko inicjuje przejscie - o dialogu decyduje guard
  close() {
    this.router.navigateByUrl("pages");
  }

  // Zadanie 7: metody publiczne - wywoluje je guard
  shouldDialogBeShown(): boolean {
    return !this.isSubmitted && this.form().dirty!;
  }

  showDialog(): Promise<boolean> {
    this.isModalShown.set(true);
    return new Promise<boolean>(resolve => this.dialogResolve = resolve);
  }

  protected cancelClose() {
    this.isModalShown.set(false);
    this.dialogResolve?.(false);
  }

  protected confirmClose() {
    this.isModalShown.set(false);
    this.dialogResolve?.(true);
  }
}
