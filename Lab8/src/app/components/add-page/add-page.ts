import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { PageService } from '../../services/page.service';

@Component({
  selector: 'app-add-page',
  imports: [FormsModule],
  templateUrl: './add-page.html'
})
export class AddPage {
  private pageService = inject(PageService);
  private router = inject(Router);

  protected page = {
    title: '',
    url: '',
    description: ''
  };

  protected submit(form: NgForm) {
    if (form.valid) {
      this.pageService.addPage(this.page);
      this.router.navigateByUrl('/pages');
    }
  }

  protected cancel() {
    this.router.navigateByUrl('/pages');
  }
}