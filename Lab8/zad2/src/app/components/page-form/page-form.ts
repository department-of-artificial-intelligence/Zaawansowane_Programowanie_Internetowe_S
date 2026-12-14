import { Component, inject, signal, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { PageService } from '../../services/page.service';

@Component({
  selector: 'app-page-form',
  imports: [FormsModule],
  templateUrl: './page-form.html',
  styleUrl: './page-form.css'
})
export class PageForm {
    private pageService = inject(PageService);
    private router = inject(Router);

    protected page = { name: '', url: '', description: '' };

    private form = viewChild.required<NgForm>('pageForm');
    protected isModalShown = signal(false);
    private isSubmitted = false;
    private dialogResolve?: (result: boolean) => void;

    protected submit(form: NgForm) {
        if (form.valid) {
            this.pageService.addPage(this.page.name, this.page.url, this.page.description);
            this.isSubmitted = true;
            this.router.navigateByUrl('/pages');
        }
    }

    protected cancel() {
        this.router.navigateByUrl('/pages');
    }

    shouldDialogBeShown(): boolean {
        return !this.isSubmitted && !!this.form().dirty;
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