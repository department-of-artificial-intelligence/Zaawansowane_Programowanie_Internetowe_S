import { Component, inject } from '@angular/core';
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

    protected submit(form: NgForm) {
        if (form.valid) {
            this.pageService.addPage(this.page.name, this.page.url, this.page.description);
            this.router.navigateByUrl('/pages');
        }
    }

    protected cancel() {
        this.router.navigateByUrl('/pages');
    }
}