import { Component, OnInit, inject, input } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { PageService } from '../../services/page.service';

@Component({
  selector: 'app-edit-page',
  imports: [FormsModule],
  templateUrl: './edit-page.html',
  styleUrl: './edit-page.css'
})
export class EditPage implements OnInit {
  protected pageService = inject(PageService);
  private router = inject(Router);

  id = input.required<string>();

  protected page = { title: "", url: "" };

  ngOnInit() {
    const found = this.pageService.findById(Number(this.id()));
    if (found) {
      this.page = { title: found.title, url: found.url };
    }
    else {
      this.router.navigateByUrl("pages");
    }
  }

  protected submit(form: NgForm) {
    if (form.valid) {
      this.pageService.updatePage(Number(this.id()), this.page.title, this.page.url);
      this.router.navigateByUrl("pages");
    }
  }

  protected close() {
    this.router.navigateByUrl("pages");
  }
}
