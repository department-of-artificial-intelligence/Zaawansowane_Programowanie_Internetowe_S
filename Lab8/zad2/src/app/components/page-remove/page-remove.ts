import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { PageService } from '../../services/page.service';

// @Component bez zmian

@Component({
  selector: 'app-page-remove',
  imports: [],
  templateUrl: './page-remove.html',
  styleUrl: './page-remove.css'
})
export class PageRemove {
    private router = inject(Router);
    private pageService = inject(PageService);

    id = input.required<string>();

    protected page = computed(() => this.pageService.findById(Number(this.id())));

    protected confirm() {
        this.pageService.removePage(Number(this.id()));
        this.router.navigateByUrl('/pages');
    }

    protected cancel() {
        this.router.navigateByUrl('/pages');
    }
}